import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Users, MapPin, Star, CheckCircle, ArrowLeft, Play } from 'lucide-react';
import { webinars } from '../data/webinars';
import './WebinarDetails.css';

const WebinarDetails = () => {
  const { id } = useParams();
  const webinar = webinars.find(w => w.id === parseInt(id));

  if (!webinar) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2>Webinar not found</h2>
          <p>The webinar you're looking for doesn't exist.</p>
          <Link to="/" className="btn btn-primary">Back to Home</Link>
        </div>
      </div>
    );
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getAttendancePercentage = (attendees, maxAttendees) => {
    return Math.round((attendees / maxAttendees) * 100);
  };

  const relatedWebinars = webinars
    .filter(w => w.id !== webinar.id && w.category === webinar.category)
    .slice(0, 3);

  return (
    <div className="webinar-details">
      {/* Back Navigation */}
      <div className="container py-3">
        <Link to="/" className="back-link">
          <ArrowLeft size={20} />
          Back to Webinars
        </Link>
      </div>

      {/* Hero Section */}
      <section className="webinar-hero">
        <div className="container">
          <div className="webinar-hero-content">
            <div className="webinar-hero-info">
              <div className="webinar-meta">
                <span className="category-badge">{webinar.category}</span>
                <span className="level-badge">{webinar.level}</span>
                <span className="price-badge">{webinar.price}</span>
              </div>
              
              <h1 className="webinar-hero-title">{webinar.title}</h1>
              <p className="webinar-hero-description">{webinar.description}</p>

              <div className="webinar-key-info">
                <div className="info-item">
                  <Calendar className="info-icon" />
                  <div>
                    <strong>{formatDate(webinar.date)}</strong>
                    <span>Date</span>
                  </div>
                </div>
                <div className="info-item">
                  <Clock className="info-icon" />
                  <div>
                    <strong>{webinar.time}</strong>
                    <span>{webinar.duration}</span>
                  </div>
                </div>
                <div className="info-item">
                  <Users className="info-icon" />
                  <div>
                    <strong>{webinar.attendees.toLocaleString()} registered</strong>
                    <span>{webinar.maxAttendees.toLocaleString()} max capacity</span>
                  </div>
                </div>
              </div>

              <div className="attendance-progress">
                <div className="progress-info">
                  <span>Registration Progress</span>
                  <span>{getAttendancePercentage(webinar.attendees, webinar.maxAttendees)}% Full</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${getAttendancePercentage(webinar.attendees, webinar.maxAttendees)}%` }}
                  ></div>
                </div>
              </div>

              <div className="hero-actions">
                <Link to={`/register/${webinar.id}`} className="btn btn-primary btn-large">
                  <Play size={20} />
                  Register Now - {webinar.price}
                </Link>
                <button className="btn btn-outline btn-large">
                  Add to Calendar
                </button>
              </div>
            </div>

            <div className="webinar-hero-image">
              <img src={webinar.image} alt={webinar.title} />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="webinar-content py-5">
        <div className="container">
          <div className="content-grid">
            <div className="main-content">
              {/* Speaker Section */}
              <div className="content-section">
                <h2>About the Speaker</h2>
                <div className="speaker-card">
                  <img src={webinar.speakerImage} alt={webinar.speaker} />
                  <div className="speaker-details">
                    <h3>{webinar.speaker}</h3>
                    <p className="speaker-title">{webinar.speakerTitle}</p>
                    <p className="speaker-bio">
                      {webinar.speaker} is a renowned expert in {webinar.category.toLowerCase()} with over 10 years of experience. 
                      They have helped thousands of professionals advance their careers through practical insights and proven strategies.
                    </p>
                    <div className="speaker-rating">
                      <div className="stars">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
                        ))}
                      </div>
                      <span>4.9/5 (2,340 reviews)</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Agenda Section */}
              <div className="content-section">
                <h2>What You'll Learn</h2>
                <div className="agenda-list">
                  {webinar.agenda.map((item, index) => (
                    <div key={index} className="agenda-item">
                      <CheckCircle className="agenda-icon" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags Section */}
              <div className="content-section">
                <h2>Topics Covered</h2>
                <div className="tags-list">
                  {webinar.tags.map((tag, index) => (
                    <span key={index} className="tag">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Requirements */}
              <div className="content-section">
                <h2>Requirements</h2>
                <ul className="requirements-list">
                  <li>Stable internet connection</li>
                  <li>Computer, tablet, or smartphone</li>
                  <li>Basic understanding of {webinar.category.toLowerCase()} concepts (for {webinar.level.toLowerCase()} level)</li>
                  <li>Notebook for taking notes (recommended)</li>
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="sidebar">
              {/* Quick Info Card */}
              <div className="sidebar-card">
                <h3>Quick Info</h3>
                <div className="quick-info">
                  <div className="quick-info-item">
                    <strong>Duration:</strong>
                    <span>{webinar.duration}</span>
                  </div>
                  <div className="quick-info-item">
                    <strong>Level:</strong>
                    <span>{webinar.level}</span>
                  </div>
                  <div className="quick-info-item">
                    <strong>Category:</strong>
                    <span>{webinar.category}</span>
                  </div>
                  <div className="quick-info-item">
                    <strong>Language:</strong>
                    <span>English</span>
                  </div>
                  <div className="quick-info-item">
                    <strong>Certificate:</strong>
                    <span>Yes</span>
                  </div>
                </div>
              </div>

              {/* Registration Deadline */}
              <div className="sidebar-card urgent">
                <h3>⏰ Registration Deadline</h3>
                <p>Register before <strong>{formatDate(webinar.registrationDeadline)}</strong></p>
                <Link to={`/register/${webinar.id}`} className="btn btn-primary btn-full">
                  Register Now
                </Link>
              </div>

              {/* Share */}
              <div className="sidebar-card">
                <h3>Share This Webinar</h3>
                <div className="share-buttons">
                  <button className="share-btn">Facebook</button>
                  <button className="share-btn">Twitter</button>
                  <button className="share-btn">LinkedIn</button>
                  <button className="share-btn">Copy Link</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Webinars */}
      {relatedWebinars.length > 0 && (
        <section className="related-webinars py-5">
          <div className="container">
            <h2 className="section-title">Related Webinars</h2>
            <div className="related-grid grid grid-3">
              {relatedWebinars.map(relatedWebinar => (
                <div key={relatedWebinar.id} className="webinar-card card">
                  <div className="webinar-image">
                    <img src={relatedWebinar.image} alt={relatedWebinar.title} />
                    <div className="webinar-price">{relatedWebinar.price}</div>
                  </div>
                  <div className="webinar-content">
                    <div className="webinar-meta">
                      <span className="category-badge">{relatedWebinar.category}</span>
                      <span className="level-badge">{relatedWebinar.level}</span>
                    </div>
                    <h3 className="webinar-title">{relatedWebinar.title}</h3>
                    <p className="webinar-description">{relatedWebinar.description}</p>
                    
                    <div className="speaker-info">
                      <img src={relatedWebinar.speakerImage} alt={relatedWebinar.speaker} />
                      <div>
                        <strong>{relatedWebinar.speaker}</strong>
                        <span>{relatedWebinar.speakerTitle}</span>
                      </div>
                    </div>

                    <div className="webinar-actions">
                      <Link to={`/register/${relatedWebinar.id}`} className="btn btn-primary btn-small">
                        Register
                      </Link>
                      <Link to={`/webinar/${relatedWebinar.id}`} className="btn btn-outline btn-small">
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default WebinarDetails;