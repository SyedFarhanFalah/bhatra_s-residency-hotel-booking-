import React, { useState, useMemo } from 'react';
import { Booking } from '../types';

interface AvailabilityCalendarProps {
  roomId: string;
  bookings: Booking[];
  blockedDates?: string[];
  onDateChange: (checkIn: string, checkOut: string) => void;
  checkInDate: string;
  checkOutDate: string;
  currentBookingId?: string; // Add this prop
}

// Helper functions for date manipulation
const getDaysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
const getFirstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
const toYYYYMMDD = (date: Date) => date.toISOString().split('T')[0];
const addDays = (date: Date, days: number) => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
};


const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  roomId,
  bookings,
  blockedDates = [],
  onDateChange,
  checkInDate,
  checkOutDate,
  currentBookingId
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [hoveredDate, setHoveredDate] = useState<Date | null>(null);

  const unavailableDates = useMemo(() => {
    const dates = new Set<string>(blockedDates);
    // Exclude the current booking being modified from the availability check
    const roomBookings = bookings.filter(b => b.roomId === roomId && b.id !== currentBookingId);

    roomBookings.forEach(booking => {
      let currentDate = new Date(booking.checkInDate + 'T00:00:00');
      const endDate = new Date(booking.checkOutDate + 'T00:00:00');
      while (currentDate < endDate) {
        dates.add(toYYYYMMDD(currentDate));
        currentDate = addDays(currentDate, 1);
      }
    });
    return dates;
  }, [bookings, roomId, blockedDates, currentBookingId]);
  
  const handleDateClick = (date: Date) => {
    const dateStr = toYYYYMMDD(date);
    if (unavailableDates.has(dateStr) || date < new Date(toYYYYMMDD(new Date()))) return;

    if (!checkInDate || (checkInDate && checkOutDate)) {
      // Start a new selection
      onDateChange(dateStr, '');
    } else if (dateStr > checkInDate) {
       // Check for unavailable dates in the selected range
      let currentDate = addDays(new Date(checkInDate + 'T00:00:00'), 1);
      const endDate = new Date(dateStr + 'T00:00:00');
      let isRangeValid = true;
      while (currentDate < endDate) {
        if (unavailableDates.has(toYYYYMMDD(currentDate))) {
          isRangeValid = false;
          break;
        }
        currentDate = addDays(currentDate, 1);
      }
      
      if(isRangeValid) {
         onDateChange(checkInDate, dateStr);
      } else {
        // Range is invalid, start a new selection
         onDateChange(dateStr, '');
      }
    } else {
      // Selected date is before check-in, start new selection
      onDateChange(dateStr, '');
    }
  };

  const changeMonth = (offset: number) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const renderCalendar = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const days = [];
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-start-${i}`} className="p-1"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day);
      const dateStr = toYYYYMMDD(date);
      const todayStr = toYYYYMMDD(new Date());

      const isUnavailable = unavailableDates.has(dateStr);
      const isPast = dateStr < todayStr;
      
      let isInRange = false;
      const hoveredStr = hoveredDate ? toYYYYMMDD(hoveredDate) : null;
      if (checkInDate && !checkOutDate && hoveredStr && hoveredStr > checkInDate) {
          isInRange = dateStr > checkInDate && dateStr < hoveredStr;
      } else if (checkInDate && checkOutDate) {
          isInRange = dateStr > checkInDate && dateStr < checkOutDate;
      }

      let classNames = 'relative text-center p-1 rounded-full cursor-pointer transition-colors duration-200 text-sm';

      if (isPast || isUnavailable) {
        classNames += ' text-gray-400 line-through cursor-not-allowed';
      } else {
        classNames += ' hover:bg-brand-secondary';
      }
      
      if (dateStr === checkInDate) classNames += ' bg-brand-primary text-white font-bold rounded-l-full';
      if (dateStr === checkOutDate) classNames += ' bg-brand-primary text-white font-bold rounded-r-full';
      if (isInRange) classNames += ' bg-brand-accent/50 rounded-none';
      if (dateStr === checkInDate && dateStr === checkOutDate) classNames += ' rounded-full'; // single day selection
      if (dateStr === todayStr && !isPast) classNames += ' ring-2 ring-brand-accent';


      days.push(
        <div 
            key={day} 
            className={classNames} 
            onClick={() => handleDateClick(date)}
            onMouseEnter={() => !isPast && !isUnavailable && setHoveredDate(date)}
            onMouseLeave={() => setHoveredDate(null)}
        >
          {day}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="border rounded-lg p-3">
        <div className="flex justify-between items-center mb-2 px-2">
            <button type="button" onClick={() => changeMonth(-1)} className="p-1 rounded-full hover:bg-gray-100">&lt;</button>
            <h4 className="font-semibold text-brand-dark">{currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h4>
            <button type="button" onClick={() => changeMonth(1)} className="p-1 rounded-full hover:bg-gray-100">&gt;</button>
        </div>
        <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500 mb-1">
            <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
        </div>
        <div className="grid grid-cols-7 gap-1">
            {renderCalendar()}
        </div>
    </div>
  );
};

export default AvailabilityCalendar;