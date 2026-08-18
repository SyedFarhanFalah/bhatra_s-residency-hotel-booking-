import { Room, HotelSettings } from './types';

export const DEFAULT_ROOMS: Room[] = [
  // Ground Floor
  {
    id: '101',
    name: 'Compact Single Room',
    type: 'Standard',
    price: 3500,
    description: 'Perfect for the solo traveler, this cozy room offers a comfortable single bed and all essential amenities. Enjoy our exclusive in-room dining for breakfast, lunch, and dinner.',
    amenities: ['Free Wi-Fi', 'Flat-screen TV', '24/7 Room Service', 'Tea/Coffee Maker'],
    images: [
      'https://images.unsplash.com/photo-1590490359853-39210242b857?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ],
    bedType: 'Single',
    maxGuests: 1,
  },
  {
    id: '102',
    name: 'Standard Queen Room',
    type: 'Standard',
    price: 5500,
    description: 'A well-appointed room with a plush queen bed, ideal for couples or solo guests seeking a bit more space. All meals can be conveniently served in your room.',
    amenities: ['Free Wi--Fi', 'Air Conditioning', 'Flat-screen TV', '24/7 Room Service'],
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 
      'https://images.unsplash.com/photo-1598403336495-9d3a4b4b2c14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ],
    bedType: 'Queen',
    maxGuests: 2,
  },
  {
    id: '103',
    name: 'Deluxe King Room',
    type: 'Deluxe',
    price: 7000,
    description: 'Indulge in comfort with our Deluxe King Room, featuring a spacious layout and a luxurious king-sized bed. Enjoy our prompt 24/7 room service for all your dining needs.',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Electric Kettle'],
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ],
    bedType: 'King',
    maxGuests: 2,
  },
  {
    id: '104',
    name: 'Superior Twin Room',
    type: 'Superior',
    price: 7500,
    description: 'Perfect for friends or colleagues, this room offers two comfortable twin beds and elegant decor. Experience the convenience of having delicious meals delivered to you.',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Wardrobe'],
    images: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 
      'https://images.unsplash.com/photo-1598403336495-9d3a4b4b2c14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ],
    bedType: 'Twin',
    maxGuests: 2,
  },
  {
    id: '105',
    name: 'Family Room',
    type: 'Family',
    price: 9000,
    description: 'Spacious and accommodating, this room features a queen bed and a comfortable sofa bed, making it ideal for small families. Enjoy hassle-free meals with our in-room dining.',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Sofa Bed'],
    images: [
      'https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80', 
      'https://images.unsplash.com/photo-1562438668-bcf0ca647870?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
    ],
    bedType: 'Queen + Sofa',
    maxGuests: 4,
  },
  // First Floor
  { id: '201', name: 'Standard Queen Room', type: 'Standard', price: 5800, description: 'A well-appointed room with a plush queen bed, ideal for couples or solo guests seeking a bit more space. All meals can be conveniently served in your room.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', '24/7 Room Service'], images: ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1598403336495-9d3a4b4b2c14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'Queen', maxGuests: 2 },
  { id: '202', name: 'Deluxe King Room', type: 'Deluxe', price: 7300, description: 'Indulge in comfort with our Deluxe King Room, featuring a spacious layout and a luxurious king-sized bed. Enjoy our prompt 24/7 room service for all your dining needs.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Electric Kettle'], images: ['https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King', maxGuests: 2 },
  { id: '203', name: 'Superior King Room', type: 'Superior', price: 8000, description: 'Enjoy elevated comfort in our Superior King Room with premium furnishings and a city view. Our in-room dining service is available around the clock for your convenience.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'City View'], images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King', maxGuests: 3 },
  { id: '204', name: 'Family Room', type: 'Family', price: 9300, description: 'Spacious and accommodating, this room features a queen bed and a comfortable sofa bed, making it ideal for small families. Enjoy hassle-free meals with our in-room dining.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Sofa Bed'], images: ['https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80', 'https://images.unsplash.com/photo-1562438668-bcf0ca647870?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'Queen + Sofa', maxGuests: 4 },
  { id: '205', name: 'Junior Suite', type: 'Suite', price: 11000, description: 'A stylish suite with a king bed and a dedicated seating area. Whether for work or relaxation, enjoy the added space and our impeccable 24/7 in-room dining service.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Seating Area'], images: ['https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1590490359853-39210242b857?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King', maxGuests: 3 },
  // Second Floor
  { id: '301', name: 'Deluxe Queen Room', type: 'Deluxe', price: 6500, description: 'A tastefully decorated room with a comfortable queen bed on our quiet top floor. Order from our extensive menu and have it delivered to your room, any time.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service'], images: ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1598403336495-9d3a4b4b2c14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'Queen', maxGuests: 2 },
  { id: '302', name: 'Deluxe Twin Room', type: 'Deluxe', price: 6800, description: 'Featuring two separate beds, this room is perfect for travelers who prefer their own space. Our 10-minute tea service promise ensures a refreshing cup is never far away.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service'], images: ['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1598403336495-9d3a4b4b2c14?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'Twin', maxGuests: 2 },
  { id: '303', name: 'Superior Family Room', type: 'Superior', price: 10000, description: 'An expansive room designed for larger families, featuring a king bed and two twin beds. Our in-room dining makes meal times simple and enjoyable for everyone.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Two Bedrooms'], images: ['https://images.unsplash.com/photo-1568495248636-6432b97bd949?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80', 'https://images.unsplash.com/photo-1562438668-bcf0ca647870?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King + Twin', maxGuests: 5 },
  { id: '304', name: 'Executive Suite', type: 'Suite', price: 14000, description: 'Experience true luxury in our Executive Suite, offering a separate living room and premium amenities. All meals and services are brought to you.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Separate Living Room'], images: ['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King', maxGuests: 3 },
  { id: '305', name: 'Premium Suite', type: 'Suite', price: 16000, description: 'Our finest suite offers unparalleled views and ultimate comfort, with a spacious layout and elegant furnishings. Let us cater to your every need with our 24/7 room service.', amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Panoramic View', 'Bathtub'], images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80', 'https://images.unsplash.com/photo-1560185893-a55de85cf0db?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'], bedType: 'King', maxGuests: 3 },
  {
    id: '306',
    name: 'Grand Family Suite',
    type: 'Suite',
    price: 18000,
    description: 'The ultimate choice for large families or groups. This suite combines a king bed, twin beds, and a sofa bed to comfortably accommodate up to 7 guests. Enjoy family meals together with our convenient in-room dining.',
    amenities: ['Free Wi-Fi', 'Air Conditioning', 'Flat-screen TV', 'Mini Fridge', '24/7 Room Service', 'Living Area', 'Sofa Bed'],
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80', 
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1157&q=80'
    ],
    bedType: 'King + Twin + Sofa',
    maxGuests: 7,
  },
];


export const DEFAULT_SETTINGS: HotelSettings = {
  hotelName: "Bhatra's Residency",
  hotelLogo: '',
  landmark: "Bhatra's Residency, Near Morabadi Ground, Ranchi, Jharkhand. Parking available.",
  googleMapsLink: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3742658.9740691525!2d83.00401349775005!3d23.642305215832586!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398b2386df480857%3A0x62c5b809eee29004!2sJharkhand!5e0!3m2!1sen!2sin!4v1762402336227!5m2!1sen!2sin',
  whatsAppNumber: '919876543210',
  discordInviteLink: 'https://discord.gg/g2v5syjAMx',
  contactEmail: 'contact@bhatrasresidency.com',
  contactPhone: '+91 123 456 7890',
  businessCertificateUrl: 'https://lh3.googleusercontent.com/gg-dl/ABS2GSlxEA6WBw5xAVtalymY0rPxjBZ7WeQw6mBUN9XrtCHwJbGVXt0HILOT5SHXEWSK5cL6Td3ZlvSBLBBhqcYNej1prcgdAdvGAYYMRZXekVztgR6iIwP0zzX3WViQVs_UrmvY2_iXd8NFr3h9ymy3iUhpkJi-T8dLSRsnyCwnYQG6bDm9ig=s1024-rj',
  promoBanners: [
    'https://images.unsplash.com/photo-1562790351-d273a9d1e149?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1287&q=80',
    'https://images.unsplash.com/photo-1540541338287-41700207dee6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  ],
  galleryImages: [
    'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80',
    'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80'
  ],
  currentOffer: {
    title: "Special Offer on Family Rooms!",
    description: "Book any Family, Superior Family, or Grand Family Suite for 3 nights or more and get 15% off your total stay. Perfect for your next family getaway!",
    roomType: "Family"
  },
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
  staff: [
    { id: '1', name: 'Mr. Rajesh Kumar', role: 'General Manager', imageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { id: '2', name: 'Ms. Priya Sharma', role: 'Head of Housekeeping', imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=687&q=80' },
    { id: '3', name: 'Mr. Anand Patel', role: 'Front Desk Manager', imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1171&q=80' }
  ],
  foreignGuests: [
      { id: 'fg1', name: 'John Smith', country: 'USA' },
      { id: 'fg2', name: 'Maria Garcia', country: 'Spain' },
      { id: 'fg3', name: 'Ken Tanaka', country: 'Japan' },
      { id: 'fg4', name: 'Fatima Al Fassi', country: 'Morocco' },
      { id: 'fg5', name: 'Chloe Dubois', country: 'France' },
      { id: 'fg6', name: 'Liam Murphy', country: 'Ireland' },
      { id: 'fg7', name: 'Isabella Rossi', country: 'Italy' },
      { id: 'fg8', name: 'Wei Li', country: 'China' },
      { id: 'fg9', name: 'Anika Sharma', country: 'India' },
      { id: 'fg10', name: 'David Müller', country: 'Germany' },
  ],
  bbPageSettings: {
    companyName: "BHARATH BENEFITS.COM",
    logoUrl: "",
    slides: [
      {
        id: 'bbs1',
        imageUrl: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'INNOVATIVE SERVICES',
        subtitle: 'FUTURE-READY INFRASTRUCTURE'
      },
      {
        id: 'bbs2',
        imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'EXPERT CONSULTATION',
        subtitle: 'GUIDING YOUR SUCCESS'
      },
      {
        id: 'bbs3',
        imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'DATA-DRIVEN SOLUTIONS',
        subtitle: 'POWERING YOUR GROWTH'
      }
    ],
    contentPages: [
      { id: 'bbp1', path: 'products', title: 'Products', slides: [{id: 'bbps1', imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Our Products', subtitle: 'Quality and Innovation Combined'}], content: 'Details about our products will go here. This section is fully editable from the admin panel.' },
      { id: 'bbp2', path: 'services', title: 'Services', slides: [{id: 'bbps2', imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Our Services', subtitle: 'Excellence in Every Interaction'}], content: 'Details about our services will go here. This section is fully editable from the admin panel.' },
      { id: 'bbp3', path: 'schemes', title: 'Schemes', slides: [{id: 'bbps3', imageUrl: 'https://images.unsplash.com/photo-1579621970795-87f54f597063?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Our Schemes', subtitle: 'Plans That Benefit You'}], content: 'Details about our schemes will go here. This section is fully editable from the admin panel.' },
      { id: 'bbp4', path: 'about-us', title: 'About Us', slides: [{id: 'bbps4', imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c710?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'About Our Company', subtitle: 'Our Mission and Vision'}], content: 'Details about our company will go here. This section is fully editable from the admin panel.' },
      { id: 'bbp5', path: 'contact-us', title: 'Contact Us', slides: [{id: 'bbps5', imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', title: 'Get In Touch', subtitle: "We'd Love to Hear From You"}], content: 'Contact details and a form will go here. This section is fully editable from the admin panel.' },
    ],
    keyOfferings: [
      {
        id: 'ko1',
        icon: 'Product',
        title: 'Products',
        description: 'High-quality goods and materials for infrastructure, manufacturing, and energy sectors.',
        linkText: 'View Product Catalog →',
        linkPath: '/bb/products',
        imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      },
      {
        id: 'ko2',
        icon: 'Service',
        title: 'Services',
        description: 'Expert advisory, project planning, EPC, and aftermarket support for large scale projects.',
        linkText: 'Discover Services →',
        linkPath: '/bb/services',
        imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      },
      {
        id: 'ko3',
        icon: 'Scheme',
        title: 'Schemes',
        description: 'Simplified access to central and state government benefits, subsidies, and grants.',
        linkText: 'Check Eligibility →',
        linkPath: '/bb/schemes',
        imageUrl: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
      }
    ],
    aboutPlatformSection: {
      title: "ABOUT OUR PLATFORM",
      paragraph1: "Bharath Infra | Government Schemes is your comprehensive digital gateway to access over 1,000+ central and state government welfare programs across India. Our platform simplifies the complex landscape of government schemes, making benefits accessible to every citizen - from farmers and students to entrepreneurs and senior citizens.",
      paragraph2: "We provide real-time information, step-by-step application guidance, eligibility checkers, and document management tools. Our mission is to bridge the gap between government initiatives and citizens, ensuring no one misses out on benefits they deserve. Track your applications, receive timely updates, and access expert support throughout your journey.",
      buttonText: "Explore All Schemes",
      buttonLink: "/bb/schemes",
      features: [
        { id: 'pf1', icon: 'FinancialCapital', title: 'Financial Capital' },
        { id: 'pf2', icon: 'DigitalServices', title: 'Digital Services' },
        { id: 'pf3', icon: 'ExpertGuidance', title: 'Expert Guidance' },
        { id: 'pf4', icon: 'CitizenSupport', title: 'Citizen Support' },
        { id: 'pf5', icon: 'RuralUrban', title: 'Rural & Urban' },
        { id: 'pf6', icon: 'SocialWelfare', title: 'Social & Welfare' },
      ]
    },
    howItWorksSection: {
        title: "SIMPLE STEPS TO AVAIL BENEFITS",
        steps: [
            { id: 'hw1', icon: 'Register', title: 'Register & Create Profile', description: 'Sign up on our platform and complete your profile with basic information to get started.' },
            { id: 'hw2', icon: 'Discover', title: 'Discover Schemes', description: 'Browse through a curated list of central and state government schemes relevant to you.' },
            { id: 'hw3', icon: 'Apply', title: 'Apply Online', description: 'Fill out simplified application forms and upload necessary documents directly through our portal.' },
            { id: 'hw4', icon: 'Track', title: 'Track & Get Benefits', description: 'Monitor the status of your applications in real-time and receive benefits directly.' }
        ]
    },
    footerSettings: {
        aboutText: 'Your comprehensive digital gateway to access over 1,000+ central and state government welfare programs across India.',
        address: '123 Innovation Drive, Tech Park, Bangalore, 560100, India',
        phone: '+91 80 1234 5678',
        email: 'support@bharathbenefits.com'
    }
  }
};

export const ADMIN_CREDENTIALS = {
    username: 'admin',
    password: 'password123',
};