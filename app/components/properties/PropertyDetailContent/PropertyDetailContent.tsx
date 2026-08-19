'use client';

import Image from 'next/image';
import { useTranslation } from '@/lib/i18n/LanguageContext';
import PropertyGallery from '../PropertyGallery';
import PropertyMap from '../PropertyMap';
import MortgageCalculator from '../MortgageCalculator';


interface PropertyDetailContentProps {
  property: {
    id: string;
    title: string;
    location: string;
    price: string;
    description?: string | null;
    images?: string[] | null;
    beds: number;
    baths: number;
    area: string;
    garage?: number | null;
    latitude?: number | null;
    longitude?: number | null;
    agent_name?: string | null;
    agent_title?: string | null;
    agent_avatar?: string | null;
    amenities?: string[] | null;
  };
}

export default function PropertyDetailContent({ property }: PropertyDetailContentProps) {
  const { t } = useTranslation();

  const images = property.images && property.images.length > 0 ? property.images : [];
  const amenitiesList =
    property.amenities && property.amenities.length > 0
      ? property.amenities
      : [
          'Smart Home System',
          'Swimming Pool',
          'Central Heating & Cooling',
          'Electric Vehicle Charging',
          'Private Gym',
          'Wine Cellar',
        ];
  const garageVal = property.garage ?? 2;
  const latVal = property.latitude ?? 37.4419;
  const lngVal = property.longitude ?? -122.143;
  const agentNameVal = property.agent_name ?? 'Sarah Jenkins';
  const agentTitleVal = property.agent_title ?? 'Top Rated Agent';
  const agentAvatarVal =
    property.agent_avatar ??
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD4TxUmdQRb2VMjuaNxLEwLorv_dgHzoET2_wL5toSvew6nhtziaR3DX-U69DBN7J74yO6oKokpw8tqEFutJf13MeXghCy7FwZuAxnoJel6FYcKeCRUVinpZtrNnkZvXd-MY5_2MAtRD7JP5BieHixfCaeAPW04jm-y-nvF3HIrwcZ_HRDk_MrNP5WiPV3u9zNrEgM-SQoWGh4xLVSV444aZAbVl03mjjsW5WBpIeodCyqJxprTDp6Q157D06VxcdUSCf-l9UKQT-w';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8">
      {/* LEFT COLUMN: Gallery */}
      <div className="lg:col-span-8 space-y-4">
        <PropertyGallery images={images} alt={property.title} />
      </div>

      {/* RIGHT COLUMN: Sticky Info & Actions Card */}
      <div className="lg:col-span-4 relative">
        <div className="sticky top-28 space-y-6">
          {/* Core Property Actions Panel */}
          <div className="bg-white dark:bg-white/5 p-6 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
            <div className="mb-4">
              <h1 className="text-4xl font-display font-light text-nordic-dark dark:text-white mb-2">
                {property.price}
              </h1>
              <p className="text-nordic-muted font-medium flex items-center gap-1">
                <span className="material-icons text-mosque dark:text-primary text-sm">
                  location_on
                </span>
                {property.location}
              </p>
            </div>

            <div className="h-px bg-nordic-dark/5 dark:bg-white/10 my-6"></div>

            {/* Agent Detail Card */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-white dark:border-white/20 shadow-sm flex-shrink-0">
                <Image
                  alt={agentNameVal}
                  src={agentAvatarVal}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold text-nordic-dark dark:text-white">{agentNameVal}</h3>
                <div className="flex items-center gap-1 text-xs text-mosque dark:text-primary font-medium mt-0.5">
                  <span className="material-icons text-[14px]">star</span>
                  <span>{agentTitleVal}</span>
                </div>
              </div>
              <div className="ml-auto flex gap-2">
                <a
                  href={`mailto:contact@luxeestate.com?subject=Inquiry about ${encodeURIComponent(
                    property.title
                  )}`}
                  className="p-2.5 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white dark:text-primary dark:hover:text-white dark:hover:bg-mosque transition-colors flex items-center justify-center cursor-pointer"
                  title="Email Agent"
                >
                  <span className="material-icons text-sm">chat</span>
                </a>
                <a
                  href="tel:+15550199"
                  className="p-2.5 rounded-full bg-mosque/10 text-mosque hover:bg-mosque hover:text-white dark:text-primary dark:hover:text-white dark:hover:bg-mosque transition-colors flex items-center justify-center cursor-pointer"
                  title="Call Agent"
                >
                  <span className="material-icons text-sm">call</span>
                </a>
              </div>
            </div>

            {/* Call To Action buttons */}
            <div className="space-y-3">
              <button className="w-full bg-mosque hover:bg-mosque/90 text-white py-4 px-6 rounded-lg font-medium transition-all shadow-lg shadow-mosque/20 flex items-center justify-center gap-2 group cursor-pointer">
                <span className="material-icons text-xl group-hover:scale-110 transition-transform">
                  calendar_today
                </span>
                {t('details.scheduleTour')}
              </button>
              <button className="w-full bg-transparent border border-nordic-dark/10 dark:border-white/20 hover:border-mosque dark:hover:border-primary text-nordic-dark/80 dark:text-white/80 hover:text-mosque dark:hover:text-primary py-4 px-6 rounded-lg font-medium transition-all flex items-center justify-center gap-2 cursor-pointer">
                <span className="material-icons text-xl">mail_outline</span>
                {t('details.contactAgent')}
              </button>
            </div>
          </div>

          {/* Map Location Card */}
          <div className="bg-white dark:bg-white/5 p-2 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
            <div className="w-full h-[260px] rounded-lg overflow-hidden">
              <PropertyMap
                latitude={latVal}
                longitude={lngVal}
                title={property.title}
                location={property.location}
              />
            </div>
          </div>
        </div>
      </div>

      {/* LOWER LEFT COLUMN: Detailed Features, Description, Amenities, Mortgage */}
      <div className="lg:col-span-8 lg:row-start-2 -mt-8 space-y-8">
        {/* Features Stats List */}
        <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
          <h2 className="text-lg font-semibold mb-6 text-nordic-dark dark:text-white">
            {t('details.keyDetails')}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
              <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">
                square_foot
              </span>
              <span className="text-xl font-bold text-nordic-dark dark:text-white">
                {property.area}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">
                {t('properties.sqft')}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
              <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">
                bed
              </span>
              <span className="text-xl font-bold text-nordic-dark dark:text-white">
                {property.beds}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">
                {t('properties.beds')}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
              <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">
                shower
              </span>
              <span className="text-xl font-bold text-nordic-dark dark:text-white">
                {property.baths}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">
                {t('properties.baths')}
              </span>
            </div>
            <div className="flex flex-col items-center justify-center p-4 bg-mosque/5 dark:bg-white/5 rounded-lg border border-mosque/10 dark:border-white/10">
              <span className="material-icons text-mosque dark:text-primary text-2xl mb-2">
                directions_car
              </span>
              <span className="text-xl font-bold text-nordic-dark dark:text-white">
                {garageVal}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-nordic-muted font-semibold mt-1">
                {t('details.garage')}
              </span>
            </div>
          </div>
        </div>

        {/* Description Text */}
        <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
          <h2 className="text-lg font-semibold mb-4 text-nordic-dark dark:text-white">
            {t('details.aboutThisHome')}
          </h2>
          <div className="prose prose-slate max-w-none text-nordic-muted leading-relaxed text-sm">
            <p className="mb-4">
              {property.description ??
                'Experience modern luxury in this architecturally stunning home. Designed with an emphasis on indoor-outdoor living, the residence features floor-to-ceiling glass walls that flood the interiors with natural light.'}
            </p>
          </div>
        </div>

        {/* Amenities Grid */}
        <div className="bg-white dark:bg-white/5 p-8 rounded-xl shadow-card border border-mosque/5 dark:border-white/10">
          <h2 className="text-lg font-semibold mb-6 text-nordic-dark dark:text-white">
            {t('details.features')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8">
            {amenitiesList.map((amenity, index) => (
              <div key={index} className="flex items-center gap-3 text-nordic-muted text-sm">
                <span className="material-icons text-mosque dark:text-primary text-sm flex-shrink-0">
                  check_circle
                </span>
                <span>{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Mortgage Calculator */}
        <MortgageCalculator priceStr={property.price} />
      </div>
    </div>
  );
}
