import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Booking.css';

function Booking() {
  const navigate = useNavigate();
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [bookingStep, setBookingStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    tickets: 1,
    specialRequirements: ''
  });

  const events = [
    {
      id: 1,
      title: "Summer Music Festival",
      date: "July 15, 2024",
      time: "6:00 PM - 11:00 PM",
      location: "Central Park Amphitheater",
      price: 25,
      image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Experience the best local bands in this day-long music extravaganza featuring various genres and artists.",
      availableTickets: 50
    },
    {
      id: 2,
      title: "Food & Wine Tasting",
      date: "July 20, 2024",
      time: "4:00 PM - 8:00 PM",
      location: "Downtown Convention Center",
      price: 35,
      image: "https://tse1.mm.bing.net/th/id/OIP.hpvckOkrRsoIhYmkclNl8gAAAA?pid=Api&P=0&h=180",
      description: "Sample delicious cuisine and fine wines from local restaurants and vineyards.",
      availableTickets: 30
    },
    {
      id: 3,
      title: "Art Exhibition Opening",
      date: "July 25, 2024",
      time: "7:00 PM - 10:00 PM",
      location: "Modern Art Gallery",
      price: 15,
      image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Opening night of the contemporary art exhibition featuring local artists.",
      availableTickets: 20
    },
    {
      id: 4,
      title: "Comedy Night",
      date: "August 2, 2024",
      time: "8:00 PM - 10:30 PM",
      location: "Laugh Factory Club",
      price: 20,
      image: "https://template.canva.com/EAE4fI9SmnM/1/0/1600w-unj5c0W5rPc.jpg",
      description: "An evening of laughter with top local comedians and special guests.",
      availableTickets: 40
    },
    {
      id: 5,
      title: "Yoga in the Park",
      date: "August 5, 2024",
      time: "7:00 AM - 8:30 AM",
      location: "Sunrise Park",
      price: 10,
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Start your day with peaceful yoga sessions in the beautiful park setting.",
      availableTickets: 25
    },
    {
      id: 6,
      title: "Local Farmers Market",
      date: "August 10, 2024",
      time: "9:00 AM - 2:00 PM",
      location: "Town Square",
      price: 0,
      image: "https://images.unsplash.com/photo-1508313880080-c4bef0730395?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      description: "Fresh produce, local crafts, and live entertainment for the whole family.",
      availableTickets: 100
    }
  ];

  const handleEventSelect = (event) => {
    setSelectedEvent(event);
    setBookingStep(2);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBookingStep(3);
    
    console.log('Booking submitted:', { event: selectedEvent, ...formData });
  };

  const calculateTotal = () => {
    return selectedEvent ? selectedEvent.price * formData.tickets : 0;
  };

  const resetBooking = () => {
    setSelectedEvent(null);
    setBookingStep(1);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      tickets: 1,
      specialRequirements: ''
    });
  };

  return (
    <div className="booking-page">
     
      <section className="booking-hero">
        <div className="booking-hero-content">
          <h1>Book Your Next Adventure</h1>
          <p>Discover and reserve amazing local events in just a few clicks</p>
        </div>
      </section>

    
      <div className="booking-container">
       
        <div className="booking-progress">
          <div className={`progress-step ${bookingStep >= 1 ? 'active' : ''}`}>
            <span>1</span>
            <p>Select Event</p>
          </div>
          <div className={`progress-step ${bookingStep >= 2 ? 'active' : ''}`}>
            <span>2</span>
            <p>Booking Details</p>
          </div>
          <div className={`progress-step ${bookingStep >= 3 ? 'active' : ''}`}>
            <span>3</span>
            <p>Confirmation</p>
          </div>
        </div>

        {bookingStep === 1 && (
          <section className="event-selection">
            <h2>Upcoming Events</h2>
            <p className="section-subtitle">Choose from our curated selection of local events</p>
            
            <div className="events-grid">
              {events.map(event => (
                <div key={event.id} className="event-card">
                  <div className="event-image">
                    <img src={event.image} alt={event.title} />
                    <span className="event-price">
                      {event.price === 0 ? 'FREE' : `$${event.price}`}
                    </span>
                  </div>
                  <div className="event-details">
                    <h3>{event.title}</h3>
                    <div className="event-meta">
                      <span>📅 {event.date}</span>
                      <span>⏰ {event.time}</span>
                      <span>📍 {event.location}</span>
                    </div>
                    <p className="event-description">{event.description}</p>
                    <div className="event-footer">
                      <span className="tickets-available">
                        {event.availableTickets} tickets left
                      </span>
                      <button 
                        className="btn-select"
                        onClick={() => handleEventSelect(event)}
                      >
                        Select Event
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

     
        {bookingStep === 2 && selectedEvent && (
          <section className="booking-form-section">
            <div className="booking-form-container">
              <div className="event-summary">
                <h2>Booking Details</h2>
                <div className="selected-event">
                  <img src={selectedEvent.image} alt={selectedEvent.title} />
                  <div className="event-info">
                    <h3>{selectedEvent.title}</h3>
                    <p>📅 {selectedEvent.date} | ⏰ {selectedEvent.time}</p>
                    <p>📍 {selectedEvent.location}</p>
                    <p className="event-price">Price: ${selectedEvent.price} per ticket</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label htmlFor="tickets">Number of Tickets</label>
                  <select 
                    id="tickets"
                    name="tickets" 
                    value={formData.tickets}
                    onChange={handleInputChange}
                    required
                  >
                    {[...Array(Math.min(10, selectedEvent.availableTickets))].map((_, i) => (
                      <option key={i + 1} value={i + 1}>{i + 1} ticket{i !== 0 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="specialRequirements">Special Requirements (Optional)</label>
                  <textarea
                    id="specialRequirements"
                    name="specialRequirements"
                    value={formData.specialRequirements}
                    onChange={handleInputChange}
                    rows="3"
                  />
                </div>

                <div className="booking-summary">
                  <h3>Order Summary</h3>
                  <div className="summary-details">
                    <p>Tickets: {formData.tickets} x ${selectedEvent.price}</p>
                    <p>Service Fee: $2.00</p>
                    <p className="total">Total: ${calculateTotal() + 2}</p>
                  </div>
                </div>

                <div className="form-actions">
                  <button type="button" onClick={() => setBookingStep(1)} className="btn-back">
                    Back to Events
                  </button>
                  <button type="submit" className="btn-confirm">
                    Confirm Booking
                  </button>
                </div>
              </form>
            </div>
          </section>
        )}

       
        {bookingStep === 3 && selectedEvent && (
          <section className="confirmation-section">
            <div className="confirmation-content">
              <div className="confirmation-icon">✅</div>
              <h2>Booking Confirmed!</h2>
              <p className="confirmation-message">
                Thank you for your booking. Your tickets have been reserved successfully.
              </p>
              
              <div className="booking-details">
                <h3>Booking Details</h3>
                <div className="detail-item">
                  <strong>Event:</strong> {selectedEvent.title}
                </div>
                <div className="detail-item">
                  <strong>Date & Time:</strong> {selectedEvent.date} at {selectedEvent.time}
                </div>
                <div className="detail-item">
                  <strong>Location:</strong> {selectedEvent.location}
                </div>
                <div className="detail-item">
                  <strong>Tickets:</strong> {formData.tickets}
                </div>
                <div className="detail-item">
                  <strong>Total Paid:</strong> ${calculateTotal() + 2}
                </div>
                <div className="detail-item">
                  <strong>Booking Reference:</strong> LC{Date.now().toString().slice(-6)}
                </div>
              </div>

              <div className="confirmation-actions">
                <button onClick={resetBooking} className="btn-book-more">
                  Book Another Event
                </button>
                <button onClick={() => navigate('/')} className="btn-home">
                  Go to Homepage
                </button>
              </div>

              <div className="confirmation-note">
                <p>📧 A confirmation email has been sent to <strong>{formData.email}</strong></p>
                <p>📱 You can also view your tickets in the "My Bookings" section</p>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default Booking;