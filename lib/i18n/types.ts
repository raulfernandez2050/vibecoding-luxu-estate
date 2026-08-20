export type Locale = 'es' | 'en' | 'fr';

export interface SupportedLocale {
  code: Locale;
  label: string;
  nativeLabel: string;
  flag: string;
}

export const SUPPORTED_LOCALES: SupportedLocale[] = [
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', flag: '🇪🇸' },
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇬🇧' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', flag: '🇫🇷' },
];

export const DEFAULT_LOCALE: Locale = 'es';

export interface TranslationDictionary {
  navbar: {
    buy: string;
    rent: string;
    sell: string;
    savedHomes: string;
    search: string;
    notifications: string;
    profile: string;
    signIn: string;
    signOut: string;
  };
  auth: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    continueWithGoogle: string;
    continueWithGitHub: string;
    dontHaveAccount: string;
    signUp: string;
    privacyPolicy: string;
    termsOfService: string;
    helpCenter: string;
    accountTitle: string;
    loggedSuccess: string;
    signOut: string;
    backToHome: string;
  };
  hero: {
    titlePrefix: string;
    titleSanctuary: string;
    searchPlaceholder: string;
    searchButton: string;
    filtersButton: string;
    categories: {
      all: string;
      house: string;
      apartment: string;
      villa: string;
      penthouse: string;
    };
  };
  featured: {
    title: string;
    subtitle: string;
    viewAll: string;
    noFeatured: string;
    noFeaturedSub: string;
    badge: string;
  };
  properties: {
    newInMarket: string;
    updating: string;
    freshOpportunities: string;
    noPropertiesFound: string;
    resetFilters: string;
    beds: string;
    baths: string;
    sqft: string;
    sqm: string;
    forSale: string;
    forRent: string;
    perMonth: string;
    perYear: string;
    featuredBadge: string;
  };
  filterModal: {
    title: string;
    resetAll: string;
    applyFilters: string;
    location: string;
    locationPlaceholder: string;
    priceRange: string;
    minPrice: string;
    maxPrice: string;
    bedrooms: string;
    any: string;
    bathrooms: string;
    propertyType: string;
    amenities: string;
    amenityPool: string;
    amenityGarden: string;
    amenityGarage: string;
    amenitySeaView: string;
    amenityGym: string;
    amenityBalcony: string;
    amenityAirConditioning: string;
    amenitySmartHome: string;
  };
  details: {
    backToCatalog: string;
    overview: string;
    keyDetails: string;
    locationMap: string;
    features: string;
    description: string;
    contactAgent: string;
    scheduleTour: string;
    propertyAgent: string;
    askQuestion: string;
    yourName: string;
    yourEmail: string;
    yourPhone: string;
    yourMessage: string;
    messagePlaceholder: string;
    sendMessage: string;
    callAgent: string;
    price: string;
    type: string;
    status: string;
    garage: string;
    aboutThisHome: string;
  };
  mortgage: {
    estimatedPayment: string;
    startingFrom: string;
    withDown: string;
    hideCalculator: string;
    calculateMortgage: string;
    customizeLoanDetails: string;
    downPayment: string;
    interestRate: string;
    loanTerm: string;
    fixedYears: string;
    homePrice: string;
    loanAmount: string;
    estMonthly: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    propertiesLabel: string;
    aboutUs: string;
    contactUs: string;
    privacyPolicy: string;
    termsOfService: string;
    newsletterTitle: string;
    newsletterSubtitle: string;
    emailPlaceholder: string;
    subscribe: string;
    rightsReserved: string;
  };
}
