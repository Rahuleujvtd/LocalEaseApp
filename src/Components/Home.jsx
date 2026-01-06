
import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Book Local Events with Ease</h1>
          <p>Discover and reserve the best local events, parties, and gatherings in your area</p>
          <div className="hero-buttons">
            <button className="btn-primary">Find Events</button>
            <button className="btn-secondary">Host an Event</button>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="People celebrating at an event" />
        </div>
      </section>

      
      <section className="featured-events">
        <h2>Featured Events</h2>
        <div className="events-grid">
          <div className="event-card">
            <div className="event-image">
              <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Birthday Party" />
              <span className="event-date">Jun 25</span>
            </div>
            <div className="event-details">
              <h3>Birthday Bash</h3>
              <p className="event-location">📍 City Park, Downtown</p>
              <p className="event-description">Join us for a fun-filled birthday celebration with music, food, and games!</p>
              <div className="event-footer">
                <span className="event-price">Free</span>
                <button className="btn-book">Book Now</button>
              </div>
            </div>
          </div>

          <div className="event-card">
            <div className="event-image">
              <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Music Concert" />
              <span className="event-date">Jun 28</span>
            </div>
            <div className="event-details">
              <h3> Music Festival</h3>
              <p className="event-location">🎵 Riverside Amphitheater</p>
              <p className="event-description">Experience the best local bands and artists in this day-long music extravaganza.</p>
              <div className="event-footer">
                <span className="event-price">$25</span>
                <button className="btn-book">Book Now</button>
              </div>
            </div>
          </div>

          <div className="event-card">
            <div className="event-image">
              <img src="https://images.unsplash.com/photo-1551893478-d726eaf0442c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Food Festival" />
              <span className="event-date">Jul 2</span>
            </div>
            <div className="event-details">
              <h3>Food & Wine Tasting</h3>
              <p className="event-location">🍷 Convention Center</p>
              <p className="event-description">Sample delicious cuisine and fine wines from local restaurants and vineyards.</p>
              <div className="event-footer">
                <span className="event-price">$35</span>
                <button className="btn-book">Book Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section id="about" className="how-it-works">
        <h2>How LocalEase Works</h2>
        <div className="steps-container">
          <div className="step">
            <div className="step-icon">1</div>
            <h3>Discover Events</h3>
            <p>Browse through various local events happening in your area</p>
          </div>
          <div className="step">
            <div className="step-icon">2</div>
            <h3>Book Tickets</h3>
            <p>Reserve your spot with our easy booking system</p>
          </div>
          <div className="step">
            <div className="step-icon">3</div>
            <h3>Enjoy the Event</h3>
            <p>Attend and have a great time at your chosen event</p>
          </div>
        </div>
      </section>

      
      {/* <section id="services" className="services-section">
        <h2>Our Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">🎪</div>
            <h3>Event Booking</h3>
            <p>Book tickets for various local events with just a few clicks</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📅</div>
            <h3>Event Management</h3>
            <p>Tools for event organizers to manage their events efficiently</p>
          </div>
          <div className="service-card">
            <div className="service-icon">📱</div>
            <h3>Mobile Access</h3>
            <p>Access and book events from anywhere using our mobile app</p>
          </div>
          <div className="service-card">
            <div className="service-icon">💬</div>
            <h3>Customer Support</h3>
            <p>24/7 support to help with any booking issues or questions</p>
          </div>
        </div>
      </section> */}

      
      <section className="testimonials">
        <h2>What People Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <p>"LocalEase made finding and booking local events so simple! I've discovered amazing events in my city that I wouldn't have known about otherwise."</p>
            <div className="testimonial-author">
              <strong>Amrita Bhagat</strong>
              <span>Regular User</span>
            </div>
          </div>
          <div className="testimonial-card">
            <p>"As an event organizer, LocalEase has streamlined my booking process and helped me reach a wider audience. Highly recommended!"</p>
            <div className="testimonial-author">
              <strong>Damanpreet Kaur</strong>
              <span>Event Organizer</span>
            </div>
          </div>
          <div className="testimonial-card">
            <p>"The interface is intuitive, and booking tickets takes just seconds. I use LocalEase for all my event planning now."</p>
            <div className="testimonial-author">
              <strong>Anjali Rattan</strong>
              <span>Frequent Booker</span>
            </div>
          </div>
        </div>
      </section>

      
      <section id="booking" className="cta-section">
        <h2>Ready to Find Your Next Event?</h2>
        <p>Join thousands of users who are discovering and booking local events with ease</p>
        <button className="btn-primary">Get Started</button>
      </section>

      
      <footer id="contact" className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LocalEase</h3>
            <p>Making local event booking simple and convenient for everyone.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#booking">Booking</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact Us</h4>
            <p>Email: info@localease.com</p>
            <p>Phone: 9622328027</p>
            <p>Address: Event Street, Delhi</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 LocalEase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;