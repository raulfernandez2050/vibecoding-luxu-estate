'use client';

import { useState, useMemo } from 'react';
import type { Property } from '@/lib/queries/properties';

interface PropertiesClientProps {
  initialProperties: Property[];
  totalProperties: number;
}

export default function PropertiesClient({
  initialProperties,
  totalProperties,
}: PropertiesClientProps) {
  const [propertiesList, setPropertiesList] = useState<Property[]>(initialProperties);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'buy' | 'rent' | 'featured'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Form states for Add Property
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [propertyType, setPropertyType] = useState<'House' | 'Apartment' | 'Villa' | 'Penthouse'>('Villa');
  const [category, setCategory] = useState<'buy' | 'rent'>('buy');
  const [beds, setBeds] = useState(3);
  const [baths, setBaths] = useState(2);
  const [area, setArea] = useState('2,200 sqft');

  const pageSize = 5;

  // Filter properties
  const filteredProperties = useMemo(() => {
    return propertiesList.filter((p) => {
      const matchesSearch =
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.price.toLowerCase().includes(searchTerm.toLowerCase());

      let matchesFilter = true;
      if (activeFilter === 'buy') matchesFilter = p.category === 'buy';
      if (activeFilter === 'rent') matchesFilter = p.category === 'rent';
      if (activeFilter === 'featured') matchesFilter = p.is_featured;

      return matchesSearch && matchesFilter;
    });
  }, [propertiesList, searchTerm, activeFilter]);

  // Stats calculation
  const totalListingsCount = propertiesList.length > 0 ? propertiesList.length : totalProperties;
  const activeCount = propertiesList.filter((p) => !p.is_featured).length;
  const featuredCount = propertiesList.filter((p) => p.is_featured).length;

  // Pagination calculation
  const totalCount = filteredProperties.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const validPage = Math.min(currentPage, totalPages);
  
  const startIndex = (validPage - 1) * pageSize;
  const paginatedProperties = filteredProperties.slice(startIndex, startIndex + pageSize);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleAddPropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    const newProp: Property = {
      id: `prop-${Date.now()}`,
      title,
      location: location || 'Copenhagen, Denmark',
      price: price.startsWith('$') ? price : `$${price}`,
      period: category === 'rent' ? '/month' : null,
      type: category === 'buy' ? 'FOR SALE' : 'FOR RENT',
      category,
      property_type: propertyType,
      beds: Number(beds),
      baths: Number(baths),
      area: area || '2,000 sqft',
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'],
      alt: title,
      is_featured: false,
      badge: category === 'buy' ? 'FOR SALE' : 'FOR RENT',
      created_at: new Date().toISOString(),
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      description: null,
      amenities: null,
      garage: null,
      latitude: null,
      longitude: null,
      agent_name: null,
      agent_title: null,
      agent_avatar: null,
    };

    setPropertiesList([newProp, ...propertiesList]);
    setIsAddModalOpen(false);
    // Reset form
    setTitle('');
    setLocation('');
    setPrice('');
    alert('Propiedad agregada exitosamente.');
  };

  const handleDeleteProperty = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta propiedad?')) {
      setPropertiesList(propertiesList.filter((p) => p.id !== id));
    }
  };

  return (
    <div>
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-[#19322F] tracking-tight">My Properties</h1>
          <p className="text-gray-500 mt-1 text-sm">
            Manage your portfolio and track active listing performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Filter dropdown / Toggle */}
          <div className="relative inline-block text-left">
            <select
              value={activeFilter}
              onChange={(e) => {
                setActiveFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="bg-white border border-gray-200 text-[#19322F] hover:bg-gray-50 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm cursor-pointer outline-none"
            >
              <option value="all">Filter: All Properties</option>
              <option value="buy">For Sale (Buy)</option>
              <option value="rent">For Rent</option>
              <option value="featured">Featured Collections</option>
            </select>
          </div>

          {/* Add New Property Button */}
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="bg-[#006655] hover:bg-[#004d40] text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md shadow-[#006655]/20 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            <span className="material-icons text-base">add</span>
            Add New Property
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl border border-[#006655]/10 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Total Listings</p>
            <p className="text-2xl font-bold text-[#19322F] mt-1">{totalListingsCount}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-[#006655]/10 flex items-center justify-center text-[#006655]">
            <span className="material-icons">apartment</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#006655]/10 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Active Properties</p>
            <p className="text-2xl font-bold text-[#19322F] mt-1">{activeCount}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#006655]">
            <span className="material-icons">check_circle</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-[#006655]/10 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-gray-500">Featured Collections</p>
            <p className="text-2xl font-bold text-[#19322F] mt-1">{featuredCount}</p>
          </div>
          <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
            <span className="material-icons">star</span>
          </div>
        </div>
      </div>

      {/* Search Bar Input */}
      <div className="mb-6 relative max-w-md">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <span className="material-icons text-[#19322F]/40 text-lg">search</span>
        </div>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Filter by title, address, or price..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-[#19322F] focus:ring-2 focus:ring-[#006655] focus:outline-none shadow-sm"
        />
      </div>

      {/* Property List Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Table Header */}
        <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50/50 border-b border-gray-100 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <div className="col-span-6">Property Details</div>
          <div className="col-span-2">Price</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>

        {/* Property List Rows */}
        <div className="divide-y divide-gray-100">
          {paginatedProperties.map((property) => (
            <div
              key={property.id}
              className="group grid grid-cols-1 md:grid-cols-12 gap-4 px-6 py-5 hover:bg-[#EEF6F6]/50 transition-colors items-center"
            >
              {/* Property Details */}
              <div className="col-span-12 md:col-span-6 flex gap-4 items-center">
                <div className="relative h-20 w-28 flex-shrink-0 rounded-lg overflow-hidden bg-gray-200 shadow-sm">
                  <img
                    src={property.images?.[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'}
                    alt={property.alt || property.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#19322F] group-hover:text-[#006655] transition-colors cursor-pointer">
                    {property.title}
                  </h3>
                  <p className="text-sm text-gray-500">{property.location}</p>
                  <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                    <span className="flex items-center gap-1">
                      <span className="material-icons text-[14px]">bed</span> {property.beds} Beds
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span className="flex items-center gap-1">
                      <span className="material-icons text-[14px]">bathtub</span> {property.baths} Baths
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                    <span>{property.area}</span>
                  </div>
                </div>
              </div>

              {/* Price */}
              <div className="col-span-6 md:col-span-2">
                <div className="text-base font-semibold text-[#19322F]">{property.price}</div>
                <div className="text-xs text-gray-400">
                  {property.period ? `Period: ${property.period}` : property.category === 'rent' ? 'Rent' : 'For Sale'}
                </div>
              </div>

              {/* Status */}
              <div className="col-span-6 md:col-span-2">
                {property.is_featured ? (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-800 border border-amber-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-1.5"></span>
                    Featured
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-[#D9ECC8] text-[#006655] border border-[#006655]/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#006655] mr-1.5"></span>
                    Active
                  </span>
                )}
              </div>

              {/* Actions */}
              <div className="col-span-12 md:col-span-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => alert(`Edit property ID: ${property.id}`)}
                  className="p-2 rounded-lg text-gray-400 hover:text-[#006655] hover:bg-[#D9ECC8]/40 transition-all"
                  title="Edit Property"
                >
                  <span className="material-icons text-xl">edit</span>
                </button>
                <button
                  onClick={() => handleDeleteProperty(property.id)}
                  className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all"
                  title="Delete Property"
                >
                  <span className="material-icons text-xl">delete_outline</span>
                </button>
              </div>
            </div>
          ))}

          {paginatedProperties.length === 0 && (
            <div className="px-6 py-12 text-center text-gray-500">
              <span className="material-icons text-4xl text-gray-300 mb-2">apartment</span>
              <p className="font-medium text-sm">No properties match your filter criteria.</p>
            </div>
          )}
        </div>

        {/* Pagination Footer */}
        {totalCount > 0 && (
          <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
            <div className="text-sm text-gray-500">
              Showing <span className="font-medium text-[#19322F]">{startIndex + 1}</span> to{' '}
              <span className="font-medium text-[#19322F]">
                {Math.min(startIndex + pageSize, totalCount)}
              </span>{' '}
              of <span className="font-medium text-[#19322F]">{totalCount}</span> results
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => handlePageChange(validPage - 1)}
                disabled={validPage === 1}
                className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md text-gray-600 hover:bg-white disabled:opacity-40 transition-colors"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  onClick={() => handlePageChange(pageNum)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                    pageNum === validPage
                      ? 'bg-[#006655] text-white shadow-sm'
                      : 'bg-transparent text-gray-600 hover:bg-white'
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                onClick={() => handlePageChange(validPage + 1)}
                disabled={validPage === totalPages}
                className="px-3 py-1.5 text-xs font-medium border border-gray-200 rounded-md text-gray-600 hover:bg-white disabled:opacity-40 transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Property Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 animate-fade-in">
          <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl border border-gray-100">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-[#19322F]">Add New Property</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <span className="material-icons">close</span>
              </button>
            </div>

            <form onSubmit={handleAddPropertySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                  Property Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. The Glass Pavilion"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                    Price
                  </label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="$1,250,000"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as 'buy' | 'rent')}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none bg-white"
                  >
                    <option value="buy">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                  Location / Address
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="12 Willow Creek Ln, Copenhagen"
                  className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                    Beds
                  </label>
                  <input
                    type="number"
                    value={beds}
                    onChange={(e) => setBeds(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                    Baths
                  </label>
                  <input
                    type="number"
                    value={baths}
                    onChange={(e) => setBaths(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#19322F] mb-1 uppercase tracking-wider">
                    Area
                  </label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="2,450 sqft"
                    className="w-full px-3.5 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-[#006655] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-medium text-white bg-[#006655] hover:bg-[#004d40] rounded-lg transition-colors shadow-sm"
                >
                  Save Property
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
