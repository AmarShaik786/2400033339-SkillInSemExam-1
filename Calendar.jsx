import React, { useState } from "react";
import "./Calendar.css"; // optional styling

const Calendar = () => {
  const today = new Date();
  const [selectedDate, setSelectedDate] = useState(null);

  // Predefined events
  const events = [
    { date: "2025-10-05", title: "Team Meeting", description: "Discuss project goals." },
    { date: "2025-10-12", title: "Hackathon", description: "Join the coding challenge!" },
    { date: "2025-10-17", title: "Demo Day", description: "Present final project." },
  ];

  const year = today.getFullYear();
  const month = today.getMonth();

  // Get first and last day of current month
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const daysInMonth = lastDay.getDate();
  const startDay = firstDay.getDay();

  const handleDateClick = (day) => {
    const selected = new Date(year, month, day);
    setSelectedDate(selected);
  };

  const getEventsForDate = (date) => {
    const formattedDate = date.toISOString().split("T")[0];
    return events.filter((e) => e.date === formattedDate);
  };

  const renderCalendarDays = () => {
    const days = [];
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="empty"></div>);
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected =
        selectedDate &&
        selectedDate.getDate() === day &&
        selectedDate.getMonth() === month;
      days.push(
        <div
          key={day}
          className={`day ${isSelected ? "selected" : ""}`}
          onClick={() => handleDateClick(day)}
        >
          {day}
        </div>
      );
    }
    return days;
  };

  const eventsToShow = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="calendar-container">
      <h2>
        {today.toLocaleString("default", { month: "long" })} {year}
      </h2>

      <div className="calendar-grid">{renderCalendarDays()}</div>

      <div className="event-section">
        {selectedDate ? (
          <>
            <h3>
              Events on {selectedDate.toDateString()}
            </h3>
            {eventsToShow.length > 0 ? (
              <ul>
                {eventsToShow.map((event, index) => (
                  <li key={index}>
                    <strong>{event.title}</strong> — {event.description}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No events for this date.</p>
            )}
          </>
        ) : (
          <p>Select a date to see events.</p>
        )}
      </div>
    </div>
  );
};

export default Calendar;
