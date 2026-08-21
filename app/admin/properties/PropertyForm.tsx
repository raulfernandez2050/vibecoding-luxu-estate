'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { Property } from '@/lib/queries/properties';
import { uploadPropertyImage, saveProperty } from '@/lib/queries/properties';

const PropertyMapWrapper = dynamic(
  () => import('@/app/components/properties/PropertyMap/PropertyMapWrapper'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full min-h-[192px] flex items-center justify-center bg-gray-100">
        <span className="material-icons animate-spin text-[#006655] text-2xl">refresh</span>
      </div>
    ),
  }
);

interface PropertyFormProps {
  initialProperty?: Property | null;
}

export default function PropertyForm({ initialProperty }: PropertyFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialProperty?.id);

  // Form State
  const [title, setTitle] = useState(initialProperty?.title || '');
  const [price, setPrice] = useState(
    initialProperty?.price ? initialProperty.price.replace(/[^0-9.]/g, '') : ''
  );
  const [status, setStatus] = useState(initialProperty?.category === 'rent' ? 'for-rent' : 'for-sale');
  const [propertyType, setPropertyType] = useState<Property['property_type']>(
    initialProperty?.property_type || 'Villa'
  );
  const [description, setDescription] = useState(initialProperty?.description || '');
  const [location, setLocation] = useState(initialProperty?.location || '');
  const [latitude, setLatitude] = useState<string>(
    initialProperty?.latitude != null ? String(initialProperty.latitude) : ''
  );
  const [longitude, setLongitude] = useState<string>(
    initialProperty?.longitude != null ? String(initialProperty.longitude) : ''
  );
  const [area, setArea] = useState(
    initialProperty?.area ? initialProperty.area.replace(/[^0-9]/g, '') : ''
  );
  const [yearBuilt, setYearBuilt] = useState<string>(
    initialProperty?.year_built ? String(initialProperty.year_built) : '2024'
  );
  const [beds, setBeds] = useState(initialProperty?.beds ?? 3);
  const [baths, setBaths] = useState(initialProperty?.baths ?? 2);
  const [parking, setParking] = useState(initialProperty?.garage ?? 1);

  // Images Gallery
  const [images, setImages] = useState<string[]>(
    initialProperty?.images && initialProperty.images.length > 0
      ? initialProperty.images
      : [
          'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
        ]
  );
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Amenities
  const availableAmenities = [
    'Swimming Pool',
    'Garden',
    'Air Conditioning',
    'Smart Home',
    'Gym',
    'Balcony',
    'Elevator',
    'Security System',
    'Garage',
  ];
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    initialProperty?.amenities || ['Garden', 'Air Conditioning', 'Smart Home']
  );

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setIsUploading(true);
    const newImageUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const url = await uploadPropertyImage(file);
      if (url) {
        newImageUrls.push(url);
      }
    }

    setImages((prev) => [...prev, ...newImageUrls]);
    setIsUploading(false);
  };

  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSetMainImage = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const updated = [...prev];
      const selected = updated.splice(index, 1)[0];
      return [selected, ...updated];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !price) {
      alert('Por favor completa el título y el precio.');
      return;
    }

    setIsSaving(true);

    const category = status === 'for-rent' ? 'rent' : 'buy';
    const type = status === 'for-rent' ? 'FOR RENT' : 'FOR SALE';
    const period = status === 'for-rent' ? '/month' : null;
    const formattedPrice = `$${Number(price).toLocaleString()}`;
    const formattedArea = area ? `${area} sqft` : '2,000 sqft';

    const payload: Partial<Property> = {
      ...(isEditing && initialProperty ? { id: initialProperty.id } : {}),
      title: title.trim(),
      price: formattedPrice,
      period,
      type,
      category,
      property_type: propertyType,
      description,
      location: location || 'Copenhagen, Denmark',
      latitude: latitude.trim() !== '' ? Number(latitude) : null,
      longitude: longitude.trim() !== '' ? Number(longitude) : null,
      area: formattedArea,
      year_built: Number(yearBuilt) || 2024,
      beds,
      baths,
      garage: parking,
      images: images.length > 0 ? images : ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80'],
      amenities: selectedAmenities,
      badge: category === 'buy' ? 'FOR SALE' : 'FOR RENT',
      alt: title.trim(),
    };

    const res = await saveProperty(payload);

    setIsSaving(false);

    if (res.success) {
      alert(isEditing ? 'Propiedad actualizada exitosamente.' : 'Propiedad creada exitosamente.');
      router.push('/admin/properties');
      router.refresh();
    } else {
      alert(`Error al guardar la propiedad: ${res.error || 'Intenta de nuevo.'}`);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-[#19322F]">
      {/* Header Section */}
      <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-6">
        <div className="space-y-3">
          <nav aria-label="Breadcrumb" className="flex">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sf">
              <li>
                <Link href="/admin/properties" className="hover:text-[#006655] transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <span className="material-icons text-xs text-gray-400">chevron_right</span>
              </li>
              <li aria-current="page" className="text-[#19322F] font-bold">
                {isEditing ? 'Edit Property' : 'Add New'}
              </li>
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#19322F] tracking-tight mb-1">
              {isEditing ? `Edit: ${initialProperty?.title}` : 'Add New Property'}
            </h1>
            <p className="text-sm text-gray-500 max-w-2xl font-sf">
              Fill in the details below to {isEditing ? 'update your' : 'create a new'} listing. Fields marked with * are mandatory.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/properties"
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-[#19322F] hover:bg-gray-50 transition-colors font-medium text-sm font-sf"
          >
            Cancel
          </Link>
          <button
            onClick={handleSubmit}
            disabled={isSaving}
            className="px-5 py-2.5 rounded-lg bg-[#006655] hover:bg-[#19322F] text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 text-sm font-sf disabled:opacity-50"
          >
            <span className="material-icons text-sm">{isSaving ? 'sync' : 'save'}</span>
            {isSaving ? 'Saving...' : isEditing ? 'Update Property' : 'Save Property'}
          </button>
        </div>
      </header>

      {/* Main Form Layout */}
      <form onSubmit={handleSubmit} className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* Left Column (8 Cols) */}
        <div className="xl:col-span-8 space-y-8">
          {/* Basic Information Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-5 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/20 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">info</span>
              </div>
              <h2 className="text-xl font-bold text-[#19322F]">Basic Information</h2>
            </div>

            <div className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf" htmlFor="title">
                  Property Title <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Modern Penthouse with Ocean View"
                  className="w-full text-base px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf" htmlFor="price">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf text-sm">$</span>
                    <input
                      id="price"
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-7 pr-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-medium font-sf outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf" htmlFor="status">
                    Status
                  </label>
                  <select
                    id="status"
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf cursor-pointer outline-none"
                  >
                    <option value="for-sale">For Sale</option>
                    <option value="for-rent">For Rent</option>
                    <option value="sold">Sold</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf" htmlFor="type">
                    Property Type
                  </label>
                  <select
                    id="type"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as any)}
                    className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf cursor-pointer outline-none"
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Penthouse">Penthouse</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Description Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-5 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/20 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">description</span>
              </div>
              <h2 className="text-xl font-bold text-[#19322F]">Description</h2>
            </div>

            <div className="p-8">
              <div className="mb-3 flex gap-2 border-b border-gray-100 pb-2">
                <button
                  type="button"
                  className="p-1.5 text-gray-400 hover:text-[#19322F] hover:bg-gray-50 rounded transition-colors"
                  title="Bold"
                >
                  <span className="material-icons text-lg">format_bold</span>
                </button>
                <button
                  type="button"
                  className="p-1.5 text-gray-400 hover:text-[#19322F] hover:bg-gray-50 rounded transition-colors"
                  title="Italic"
                >
                  <span className="material-icons text-lg">format_italic</span>
                </button>
                <button
                  type="button"
                  className="p-1.5 text-gray-400 hover:text-[#19322F] hover:bg-gray-50 rounded transition-colors"
                  title="List"
                >
                  <span className="material-icons text-lg">format_list_bulleted</span>
                </button>
              </div>

              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={2000}
                placeholder="Describe the property features, neighborhood, and unique selling points..."
                className="w-full px-4 py-3 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-base font-sf leading-relaxed resize-y min-h-[180px] outline-none"
              />
              <div className="mt-2 text-right text-xs text-gray-400 font-sf">
                {description.length} / 2000 characters
              </div>
            </div>
          </div>

          {/* Gallery Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-5 border-b border-[#D9ECC8]/30 flex justify-between items-center bg-gradient-to-r from-[#D9ECC8]/20 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                  <span className="material-icons text-lg">image</span>
                </div>
                <h2 className="text-xl font-bold text-[#19322F]">Gallery</h2>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded font-sf">
                JPG, PNG, WEBP (Supabase Storage)
              </span>
            </div>

            <div className="p-8">
              {/* Drag & Drop Upload Container */}
              <div className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50 p-8 text-center hover:bg-[#D9ECC8]/10 hover:border-[#006655]/40 transition-colors cursor-pointer group">
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={isUploading}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-[#006655] group-hover:scale-110 transition-transform duration-300">
                    <span className="material-icons text-2xl">
                      {isUploading ? 'sync' : 'cloud_upload'}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-[#19322F] font-sf">
                      {isUploading ? 'Uploading to Supabase Bucket...' : 'Click or drag images here'}
                    </p>
                    <p className="text-xs text-gray-400 font-sf">Max file size 5MB per image</p>
                  </div>
                </div>
              </div>

              {/* Thumbnails Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {images.map((imgUrl, index) => (
                  <div
                    key={index}
                    className="aspect-square rounded-lg overflow-hidden relative group shadow-sm border border-gray-100"
                  >
                    <img
                      src={imgUrl}
                      alt={`Property image ${index + 1}`}
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80';
                      }}
                      className="w-full h-full object-cover"
                    />

                    <div className="absolute inset-0 bg-[#19322F]/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(index)}
                        className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors shadow-sm"
                        title="Delete image"
                      >
                        <span className="material-icons text-sm">delete</span>
                      </button>
                      {index !== 0 && (
                        <button
                          type="button"
                          onClick={() => handleSetMainImage(index)}
                          className="w-8 h-8 rounded-full bg-white text-[#19322F] hover:bg-gray-50 flex items-center justify-center transition-colors shadow-sm"
                          title="Set as Main"
                        >
                          <span className="material-icons text-sm">star</span>
                        </button>
                      )}
                    </div>

                    {index === 0 && (
                      <span className="absolute top-2 left-2 bg-[#006655] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm font-sf uppercase tracking-wider">
                        Main
                      </span>
                    )}
                  </div>
                ))}

                <label className="aspect-square rounded-lg border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-400 hover:text-[#006655] hover:border-[#006655] hover:bg-[#D9ECC8]/20 transition-all cursor-pointer group">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    disabled={isUploading}
                    className="hidden"
                  />
                  <span className="material-icons group-hover:scale-110 transition-transform">add</span>
                  <span className="text-xs mt-1 font-medium font-sf">Add More</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (4 Cols) */}
        <div className="xl:col-span-4 space-y-8">
          {/* Location Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/20 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">place</span>
              </div>
              <h2 className="text-lg font-bold text-[#19322F]">Location</h2>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#19322F] mb-1.5 font-sf" htmlFor="location">
                  Address
                </label>
                <input
                  id="location"
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Street Address, City, Zip"
                  className="w-full px-4 py-2.5 rounded-md border border-gray-200 bg-white text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all text-sm font-sf outline-none"
                />
              </div>

              {/* Coordinates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 font-sf" htmlFor="latitude">
                    <span className="flex items-center gap-1">
                      <span className="material-icons text-[13px] text-[#006655]">my_location</span>
                      Latitude
                    </span>
                  </label>
                  <input
                    id="latitude"
                    type="number"
                    step="0.000001"
                    value={latitude}
                    onChange={(e) => setLatitude(e.target.value)}
                    placeholder="e.g. 55.6761"
                    className="w-full px-3 py-2 rounded-md border border-gray-200 bg-gray-50 text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] focus:bg-white transition-all text-sm font-sf outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5 font-sf" htmlFor="longitude">
                    <span className="flex items-center gap-1">
                      <span className="material-icons text-[13px] text-[#006655]">explore</span>
                      Longitude
                    </span>
                  </label>
                  <input
                    id="longitude"
                    type="number"
                    step="0.000001"
                    value={longitude}
                    onChange={(e) => setLongitude(e.target.value)}
                    placeholder="e.g. 12.5683"
                    className="w-full px-3 py-2 rounded-md border border-gray-200 bg-gray-50 text-[#19322F] placeholder-gray-400 focus:ring-1 focus:ring-[#006655] focus:border-[#006655] focus:bg-white transition-all text-sm font-sf outline-none"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-400 font-sf -mt-1">
                Used for the property map. Find coordinates on <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="text-[#006655] hover:underline">Google Maps</a>.
              </p>

              {/* Map Preview Container */}
              <div className="relative h-48 w-full rounded-lg overflow-hidden border border-gray-200">
                {latitude.trim() !== '' && longitude.trim() !== '' &&
                !isNaN(Number(latitude)) && !isNaN(Number(longitude)) ? (
                  <PropertyMapWrapper
                    latitude={Number(latitude)}
                    longitude={Number(longitude)}
                    title={title || 'Property Location'}
                    location={location || ''}
                  />
                ) : (
                  <>
                    <img
                      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80"
                      alt="Map view preview"
                      className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gray-900/10">
                      <span className="material-icons text-3xl text-gray-400">location_off</span>
                      <span className="bg-white/90 text-[#19322F] px-3 py-1.5 rounded shadow-sm backdrop-blur-sm text-xs font-bold font-sf flex items-center gap-1">
                        <span className="material-icons text-sm text-[#006655]">map</span>
                        Enter coordinates to view map
                      </span>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Details Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
            <div className="px-6 py-4 border-b border-[#D9ECC8]/30 flex items-center gap-3 bg-gradient-to-r from-[#D9ECC8]/20 to-transparent">
              <div className="w-8 h-8 rounded-full bg-[#D9ECC8] flex items-center justify-center text-[#19322F]">
                <span className="material-icons text-lg">straighten</span>
              </div>
              <h2 className="text-lg font-bold text-[#19322F]">Details</h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 font-medium font-sf mb-1 block" htmlFor="area">
                    Area (sqft / m²)
                  </label>
                  <input
                    id="area"
                    type="number"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    placeholder="0"
                    className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-gray-50 text-[#19322F] focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf text-sm outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-gray-500 font-medium font-sf mb-1 block" htmlFor="year">
                    Year Built
                  </label>
                  <input
                    id="year"
                    type="number"
                    value={yearBuilt}
                    onChange={(e) => setYearBuilt(e.target.value)}
                    placeholder="YYYY"
                    className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-gray-50 text-[#19322F] focus:bg-white focus:ring-1 focus:ring-[#006655] focus:border-[#006655] transition-all font-sf text-sm outline-none"
                  />
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Counters */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-[#19322F] font-sf flex items-center gap-2">
                    <span className="material-icons text-gray-400 text-sm">bed</span> Bedrooms
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                    <button
                      type="button"
                      onClick={() => setBeds(Math.max(0, beds - 1))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-[#19322F] text-sm font-medium font-sf">
                      {beds}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBeds(beds + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-[#19322F] font-sf flex items-center gap-2">
                    <span className="material-icons text-gray-400 text-sm">shower</span> Bathrooms
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                    <button
                      type="button"
                      onClick={() => setBaths(Math.max(0, baths - 1))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-[#19322F] text-sm font-medium font-sf">
                      {baths}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBaths(baths + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-[#19322F] font-sf flex items-center gap-2">
                    <span className="material-icons text-gray-400 text-sm">directions_car</span> Parking
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                    <button
                      type="button"
                      onClick={() => setParking(Math.max(0, parking - 1))}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100 font-bold"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-[#19322F] text-sm font-medium font-sf">
                      {parking}
                    </span>
                    <button
                      type="button"
                      onClick={() => setParking(parking + 1)}
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <hr className="border-gray-100" />

              {/* Amenities */}
              <div>
                <h3 className="text-xs font-bold text-[#19322F] mb-3 font-sf uppercase tracking-wider text-gray-500">
                  Amenities
                </h3>
                <div className="space-y-2.5">
                  {availableAmenities.map((amenity) => (
                    <label key={amenity} className="flex items-center gap-2.5 cursor-pointer group">
                      <input
                        type="checkbox"
                        checked={selectedAmenities.includes(amenity)}
                        onChange={() => toggleAmenity(amenity)}
                        className="w-4 h-4 text-[#006655] border-gray-300 rounded focus:ring-[#006655]"
                      />
                      <span className="text-sm text-gray-700 font-sf group-hover:text-[#19322F] transition-colors">
                        {amenity}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Bottom Bar */}
        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-200 shadow-xl md:hidden z-40 flex gap-3">
          <Link
            href="/admin/properties"
            className="flex-1 py-3 text-center rounded-lg border border-gray-300 bg-white text-[#19322F] font-medium font-sf text-sm"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={isSaving}
            className="flex-1 py-3 rounded-lg bg-[#006655] text-white font-medium font-sf flex justify-center items-center gap-2 text-sm"
          >
            {isSaving ? 'Saving...' : 'Save Property'}
          </button>
        </div>
      </form>
    </div>
  );
}
