import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const DatePicker = ({ selectedDate, onDateChange }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const isDateDisabled = (day) => {
    const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    return date < today;
  };

  const handleDateClick = (day) => {
    if (isDateDisabled(day)) return;
    const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    const localDate = new Date(dateObj.getTime() - (dateObj.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
    onDateChange(localDate);
  };

  const renderDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const totalDays = daysInMonth(year, month);
    const startDay = firstDayOfMonth(year, month); // 0 = Sunday
    
    const days = [];
    
    // Empty slots for previous month
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    
    // Days of the month
    for (let i = 1; i <= totalDays; i++) {
      const dateObj = new Date(year, month, i);
      const localDate = new Date(dateObj.getTime() - (dateObj.getTimezoneOffset() * 60000)).toISOString().split('T')[0];
      const isSelected = selectedDate === localDate;
      
      const disabled = isDateDisabled(i);

      days.push(
        <button
          key={`day-${i}`}
          className={`calendar-day ${isSelected ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
          onClick={() => handleDateClick(i)}
          disabled={disabled}
          type="button"
        >
          {i}
        </button>
      );
    }
    
    return days;
  };

  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Helper to format the selected date nicely
  const formattedSelectedDate = selectedDate 
    ? new Date(selectedDate + 'T00:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
    : 'No date selected';

  return (
    <section className="section animate-fade-in" style={{ animationDelay: '0.3s' }}>
      <h2 className="section-title">Preferred Date (Optional)</h2>
      <div className="date-picker-container">
        
        <div className="calendar">
          <div className="calendar-header">
            <button 
              onClick={handlePrevMonth} 
              className="calendar-nav" 
              type="button" 
              disabled={currentMonth.getMonth() === today.getMonth() && currentMonth.getFullYear() === today.getFullYear()}
            >
              <ChevronLeft size={20} />
            </button>
            <div className="calendar-month-year">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </div>
            <button onClick={handleNextMonth} className="calendar-nav" type="button">
              <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="calendar-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
              <div key={day} className="calendar-day-name">{day}</div>
            ))}
            {renderDays()}
          </div>
        </div>

        <p className="selected-summary">
          {selectedDate ? `Selected: ${formattedSelectedDate}` : 'No date selected'}
        </p>
      </div>
    </section>
  );
};

export default DatePicker;
