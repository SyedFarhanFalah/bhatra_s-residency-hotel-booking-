// Fix: Define and export all necessary types for the application.
export interface Room {
  id: string;
  name: string;
  type: string;
  price: number;
  description: string;
  amenities: string[];
  images: string[];
  bedType: string;
  maxGuests: number;
  blockedDates?: string[];
}

export type IdVerificationType = 'Aadhar-Card' | 'Passport' | 'Driving License' | 'Voter-Id';

export interface FoodPreferences {
  breakfast: 'None' | 'Veg' | 'Non-Veg';
  lunch: 'None' | 'Veg' | 'Non-Veg';
  dinner: 'None' | 'Veg' | 'Non-Veg';
}

export interface CabPickup {
  carType: string;
  pickupLocation: string;
  pickupTime: string;
}

export interface Booking {
  id: string;
  bookingNumber: string;
  guestName: string;
  guestAge: number;
  guestEmail: string;
  whatsAppNumber: string;
  idVerificationType: IdVerificationType;
  checkInDate: string;
  checkOutDate: string;
  numRooms: number;
  numGuests: number;
  bedPreference: string;
  roomId: string;
  roomName: string;
  foodPreferences: FoodPreferences;
  cabPickup?: CabPickup;
}

export interface Review {
    id: string;
    name: string;
    rating: number;
    comment: string;
}

export interface StaffMember {
    id: string;
    name: string;
    role: string;
    imageUrl: string;
}

export interface ForeignGuest {
    id: string;
    name: string;
    country: string;
}

export interface BBSlide {
    id: string;
    imageUrl: string;
    title: string;
    subtitle: string;
}

export interface BBContentPage {
    id: string;
    path: string;
    title: string;
    slides: BBSlide[];
    content: string;
}

export interface KeyOffering {
    id: string;
    icon: string;
    title: string;
    description: string;
    linkText: string;
    linkPath: string;
    imageUrl: string;
}

export interface PlatformFeature {
    id: string;
    icon: string;
    title: string;
}

export interface AboutPlatformSection {
    title: string;
    paragraph1: string;
    paragraph2: string;
    buttonText: string;
    buttonLink: string;
    features: PlatformFeature[];
}

export interface HowItWorksStep {
    id: string;
    icon: string;
    title: string;
    description: string;
}

export interface HowItWorksSection {
    title: string;
    steps: HowItWorksStep[];
}

export interface BBFooterSettings {
    aboutText: string;
    address: string;
    phone: string;
    email: string;
}

export interface BBPageSettings {
    companyName: string;
    logoUrl: string;
    slides: BBSlide[];
    contentPages: BBContentPage[];
    keyOfferings: KeyOffering[];
    aboutPlatformSection?: AboutPlatformSection;
    howItWorksSection?: HowItWorksSection;
    footerSettings?: BBFooterSettings;
}

export interface HotelSettings {
  hotelName: string;
  hotelLogo: string;
  landmark: string;
  googleMapsLink: string;
  whatsAppNumber: string;
  discordInviteLink: string;
  contactEmail: string;
  contactPhone: string;
  businessCertificateUrl: string;
  promoBanners: string[];
  galleryImages: string[];
  currentOffer: {
    title: string;
    description: string;
    roomType: string;
  };
  checkInTime: string;
  checkOutTime: string;
  staff: StaffMember[];
  foreignGuests: ForeignGuest[];
  bbPageSettings: BBPageSettings;
}