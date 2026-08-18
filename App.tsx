import React, { useState, useEffect, lazy, Suspense } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Room, Booking, HotelSettings } from './types';
import { DEFAULT_ROOMS, DEFAULT_SETTINGS } from './constants';
import Header from './components/Header';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';

// Firebase Imports
import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue, set, push, remove } from "firebase/database";

// Dynamically import pages for code-splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const RoomsPage = lazy(() => import('./pages/RoomsPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const RoomDetailsPage = lazy(() => import('./pages/RoomDetailsPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const BookingStatusPage = lazy(() => import('./pages/BookingStatusPage'));
const BBPage = lazy(() => import('./pages/BBPage'));
const BBContentPage = lazy(() => import('./pages/BBContentPage'));


// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyDixXb7l6wdlgRZrrUH6SsKnVw0BVI0FEs",
  authDomain: "hotel1-be403.firebaseapp.com",
  databaseURL: "https://hotel1-be403-default-rtdb.firebaseio.com",
  projectId: "hotel1-be403",
  storageBucket: "hotel1-be403.firebasestorage.app",
  messagingSenderId: "639649656055",
  appId: "1:639649656055:web:4fbabcc9036e15822e37f2"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);


const App: React.FC = () => {
    const [rooms, setRooms] = useState<Room[]>([]);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [settings, setSettings] = useState<HotelSettings | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const roomsRef = ref(db, 'rooms');
        const bookingsRef = ref(db, 'bookings');
        const settingsRef = ref(db, 'settings');

        const unsubscribeRooms = onValue(roomsRef, (snapshot) => {
            if (snapshot.exists()) {
                const roomsData = snapshot.val();
                const roomsArray = Object.keys(roomsData).map(key => ({ ...roomsData[key], id: key }));
                setRooms(roomsArray);
            } else {
                const defaultRoomsWithKeys = DEFAULT_ROOMS.reduce((acc, room) => {
                    acc[room.id] = room;
                    return acc;
                }, {} as Record<string, Room>);
                set(roomsRef, defaultRoomsWithKeys);
            }
        });

        const unsubscribeBookings = onValue(bookingsRef, (snapshot) => {
            if (snapshot.exists()) {
                 const bookingsData = snapshot.val();
                 const bookingsArray = Object.keys(bookingsData).map(key => ({ ...bookingsData[key], id: key }));
                 setBookings(bookingsArray);
            } else {
                 setBookings([]);
            }
        });

        const unsubscribeSettings = onValue(settingsRef, (snapshot) => {
            if (snapshot.exists()) {
                const fetchedSettings = snapshot.val();
                // Merge with defaults to ensure new settings keys are applied and prevent crashes
                const completeSettings = {
                    ...DEFAULT_SETTINGS,
                    ...fetchedSettings,
                    currentOffer: { ...DEFAULT_SETTINGS.currentOffer, ...(fetchedSettings.currentOffer || {}) },
                    bbPageSettings: { 
                        ...DEFAULT_SETTINGS.bbPageSettings, 
                        ...(fetchedSettings.bbPageSettings || {}),
                        // Deep merge content pages to ensure new pages from defaults are included
                        contentPages: (DEFAULT_SETTINGS.bbPageSettings.contentPages || []).map(defaultPage => {
                            const fetchedPage = (fetchedSettings.bbPageSettings?.contentPages || []).find((p: any) => p.id === defaultPage.id);
                            return fetchedPage ? { ...defaultPage, ...fetchedPage } : defaultPage;
                        })
                    }
                };
                setSettings(completeSettings);
            } else {
                set(settingsRef, DEFAULT_SETTINGS);
                setSettings(DEFAULT_SETTINGS);
            }
            setIsLoading(false);
        });

        return () => {
            unsubscribeRooms();
            unsubscribeBookings();
            unsubscribeSettings();
        };
    }, []);

    const handleBooking = (newBooking: Omit<Booking, 'id' | 'bookingNumber'>): Booking => {
        const bookingNumber = `BR-${Date.now()}`;
        const bookingRef = ref(db, 'bookings');
        const newBookingRef = push(bookingRef);
        
        const bookingWithId: Booking = { 
            ...newBooking, 
            id: newBookingRef.key!,
            bookingNumber 
        };
        
        set(newBookingRef, bookingWithId);
        return bookingWithId;
    };
    
    const handleUpdateBooking = (updatedBooking: Booking) => {
        if (!updatedBooking.id) {
            console.error("Booking ID is missing. Cannot update.");
            return;
        }
        set(ref(db, `bookings/${updatedBooking.id}`), updatedBooking);
    };

    const handleUpdateRooms = (updatedRooms: Room[]) => {
        const roomsAsObject = updatedRooms.reduce((acc, room) => {
            acc[room.id] = room;
            return acc;
        }, {} as Record<string, Room>);
        set(ref(db, 'rooms'), roomsAsObject);
    };

    const handleDeleteBooking = async (bookingId: string) => {
        await remove(ref(db, `bookings/${bookingId}`));
    };
    
    const handleUpdateSettings = (updatedSettings: HotelSettings) => {
        set(ref(db, 'settings'), updatedSettings);
    };

    if (isLoading || !settings) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-brand-light">
                <div className="text-xl font-semibold text-brand-primary">Loading Hotel...</div>
            </div>
        );
    }
    
    return (
        <HashRouter>
            <MainApp
                rooms={rooms}
                onUpdateRooms={handleUpdateRooms}
                bookings={bookings}
                onBook={handleBooking}
                onUpdateBooking={handleUpdateBooking}
                onDeleteBooking={handleDeleteBooking}
                settings={settings}
                onUpdateSettings={handleUpdateSettings}
            />
        </HashRouter>
    );
};

interface MainAppProps {
    rooms: Room[];
    onUpdateRooms: (updatedRooms: Room[]) => void;
    bookings: Booking[];
    onBook: (newBooking: Omit<Booking, 'id' | 'bookingNumber'>) => Booking;
    onUpdateBooking: (updatedBooking: Booking) => void;
    onDeleteBooking: (bookingId: string) => Promise<void>;
    settings: HotelSettings;
    onUpdateSettings: (updatedSettings: HotelSettings) => void;
}

const MainApp = ({ rooms, onUpdateRooms, bookings, onBook, onUpdateBooking, onDeleteBooking, settings, onUpdateSettings }: MainAppProps) => {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin');
    const isBBRoute = location.pathname.startsWith('/bb');
    const pagesWithAnimation = ['/rooms', '/booking-status', '/contact'];
    const showAnimation = pagesWithAnimation.includes(location.pathname);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);
    
    // Dynamically set the favicon
    useEffect(() => {
        let link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
        if (!link) {
            link = document.createElement('link');
            link.rel = 'icon';
            document.getElementsByTagName('head')[0].appendChild(link);
        }
        // Use uploaded logo or a default SVG icon
        link.href = settings.hotelLogo || `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='black'><path d='M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z'/></svg>`;
    }, [settings.hotelLogo]);


    const loadingFallback = (
      <div className="flex items-center justify-center" style={{ minHeight: 'calc(100vh - 160px)' }}>
          <div className="text-xl font-semibold text-brand-primary">Loading Page...</div>
      </div>
    );

    return (
        <div className={`flex flex-col min-h-screen font-sans ${isBBRoute ? 'bg-gray-800' : 'text-brand-dark bg-brand-light'} relative`}>
            {showAnimation && <AnimatedBackground />}
            {!isAdminRoute && !isBBRoute && <Header hotelName={settings.hotelName} hotelLogo={settings.hotelLogo} />}
            <main className="flex-grow relative z-10">
                <Suspense fallback={loadingFallback}>
                    <Routes>
                        <Route path="/" element={<HomePage rooms={rooms} bookings={bookings} settings={settings} />} />
                        <Route path="/rooms" element={<RoomsPage rooms={rooms} />} />
                        <Route path="/booking-status" element={<BookingStatusPage rooms={rooms} bookings={bookings} onDeleteBooking={onDeleteBooking} onUpdateBooking={onUpdateBooking} settings={settings} />} />
                        <Route path="/contact" element={<ContactPage settings={settings} />} />
                        <Route path="/room/:id" element={<RoomDetailsPage rooms={rooms} bookings={bookings} onBook={onBook} settings={settings} />} />
                        <Route path="/bb" element={<BBPage settings={settings.bbPageSettings} />} />
                        <Route path="/bb/:pagePath" element={<BBContentPage settings={settings.bbPageSettings} />} />
                        <Route path="/admin" element={<AdminPage rooms={rooms} setRooms={onUpdateRooms} bookings={bookings} onDeleteBooking={onDeleteBooking} settings={settings} setSettings={onUpdateSettings} />} />
                    </Routes>
                </Suspense>
            </main>
            {!isAdminRoute && !isBBRoute && <Footer 
                hotelName={settings.hotelName} 
                contactPhone={settings.contactPhone}
                contactEmail={settings.contactEmail}
                landmark={settings.landmark}
            />}
        </div>
    );
}

export default App;