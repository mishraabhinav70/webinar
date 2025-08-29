import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, Users, ArrowLeft, CheckCircle, CreditCard, User, Mail, Phone, Building } from 'lucide-react';
import { webinars } from '../data/webinars';
import './Registration.css';

const Registration = () => {
  const { id } = useParams();
  const webinar = webinars.find(w => w.id === parseInt(id));
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '',
    experience: '',
    interests: [],
    paymentMethod: 'credit-card',
    agreeTerms: false,
    marketingEmails: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!webinar) {
    return (
      <div className="container py-5">
        <div className="text-center">
          <h2>Webinar not found</h2>
          <p>The webinar you're trying to register for doesn't exist.</p>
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

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleInterestChange = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="registration-success">
        <div className="container">
          <div className="success-card">
            <CheckCircle className="success-icon" size={64} />
            <h1>Registration Successful!</h1>
            <p>Thank you for registering for <strong>{webinar.title}</strong></p>
            
            <div className="success-details">
              <div className="detail-item">
                <Calendar size={20} />
                <span>{formatDate(webinar.date)} at {webinar.time}</span>
              </div>
              <div className="detail-item">
                <Mail size={20} />
                <span>Confirmation sent to {formData.email}</span>
              </div>
            </div>

            <div className="success-actions">
              <Link to="/" className="btn btn-primary">
                Browse More Webinars
              </Link>
              <button className="btn btn-outline">
                Add to Calendar
              </button>
            </div>

            <div className="next-steps">
              <h3>What's Next?</h3>
              <ul>
                <li>Check your email for the webinar link and calendar invite</li>
                <li>Join 15 minutes early to test your connection</li>
                <li>Prepare any questions you'd like to ask during Q&A</li>
                <li>Follow us on social media for updates</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="registration-page">
      {/* Back Navigation */}
      <div className="container py-3">
        <Link to={`/webinar/${webinar.id}`} className="back-link">
          <ArrowLeft size={20} />
          Back to Webinar Details
        </Link>
      </div>

      <div className="container">
        <div className="registration-content">
          {/* Webinar Summary */}
          <div className="webinar-summary">
            <div className="summary-header">
              <img src={webinar.image} alt={webinar.title} />
              <div className="summary-info">
                <div className="webinar-meta">
                  <span className="category-badge">{webinar.category}</span>
                  <span className="level-badge">{webinar.level}</span>
                </div>
                <h2>{webinar.title}</h2>
                <div className="webinar-details">
                  <div className="detail">
                    <Calendar size={16} />
                    <span>{formatDate(webinar.date)}</span>
                  </div>
                  <div className="detail">
                    <Clock size={16} />
                    <span>{webinar.time} ({webinar.duration})</span>
                  </div>
                  <div className="detail">
                    <Users size={16} />
                    <span>{webinar.attendees.toLocaleString()} registered</span>
                  </div>
                </div>
                <div className="speaker-info">
                  <img src={webinar.speakerImage} alt={webinar.speaker} />
                  <div>
                    <strong>{webinar.speaker}</strong>
                    <span>{webinar.speakerTitle}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="price-summary">
              <div className="price-item">
                <span>Webinar Price:</span>
                <strong>{webinar.price}</strong>
              </div>
              {webinar.price !== 'Free' && (
                <>
                  <div className="price-item">
                    <span>Processing Fee:</span>
                    <strong>$2.99</strong>
                  </div>
                  <div className="price-item total">
                    <span>Total:</span>
                    <strong>${parseFloat(webinar.price.replace('$', '')) + 2.99}</strong>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Registration Form */}
          <div className="registration-form-container">
            <h1>Register for Webinar</h1>
            <p>Fill out the form below to secure your spot</p>

            <form onSubmit={handleSubmit} className="registration-form">
              {/* Personal Information */}
              <div className="form-section">
                <h3>
                  <User size={20} />
                  Personal Information
                </h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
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
                    />
                  </div>
                </div>
              </div>

              {/* Professional Information */}
              <div className="form-section">
                <h3>
                  <Building size={20} />
                  Professional Information
                </h3>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="company">Company</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="jobTitle">Job Title</label>
                    <input
                      type="text"
                      id="jobTitle"
                      name="jobTitle"
                      value={formData.jobTitle}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="form-group full-width">
                    <label htmlFor="experience">Experience Level</label>
                    <select
                      id="experience"
                      name="experience"
                      value={formData.experience}
                      onChange={handleInputChange}
                    >
                      <option value="">Select your experience level</option>
                      <option value="beginner">Beginner (0-2 years)</option>
                      <option value="intermediate">Intermediate (2-5 years)</option>
                      <option value="advanced">Advanced (5+ years)</option>
                      <option value="expert">Expert (10+ years)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="form-section">
                <h3>Areas of Interest (Optional)</h3>
                <div className="interests-grid">
                  {webinar.tags.map(tag => (
                    <label key={tag} className="interest-checkbox">
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(tag)}
                        onChange={() => handleInterestChange(tag)}
                      />
                      <span>{tag}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Payment Information */}
              {webinar.price !== 'Free' && (
                <div className="form-section">
                  <h3>
                    <CreditCard size={20} />
                    Payment Information
                  </h3>
                  <div className="payment-methods">
                    <label className="payment-method">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit-card"
                        checked={formData.paymentMethod === 'credit-card'}
                        onChange={handleInputChange}
                      />
                      <span>Credit Card</span>
                    </label>
                    <label className="payment-method">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={formData.paymentMethod === 'paypal'}
                        onChange={handleInputChange}
                      />
                      <span>PayPal</span>
                    </label>
                  </div>
                  
                  {formData.paymentMethod === 'credit-card' && (
                    <div className="credit-card-form">
                      <div className="form-group">
                        <label>Card Number *</label>
                        <input type="text" placeholder="1234 5678 9012 3456" required />
                      </div>
                      <div className="form-grid">
                        <div className="form-group">
                          <label>Expiry Date *</label>
                          <input type="text" placeholder="MM/YY" required />
                        </div>
                        <div className="form-group">
                          <label>CVV *</label>
                          <input type="text" placeholder="123" required />
                        </div>
                      </div>
                      <div className="form-group">
                        <label>Cardholder Name *</label>
                        <input type="text" placeholder="John Doe" required />
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Terms and Conditions */}
              <div className="form-section">
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleInputChange}
                      required
                    />
                    <span>I agree to the <a href="#" target="_blank">Terms and Conditions</a> and <a href="#" target="_blank">Privacy Policy</a> *</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="marketingEmails"
                      checked={formData.marketingEmails}
                      onChange={handleInputChange}
                    />
                    <span>I would like to receive marketing emails about future webinars and events</span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="btn btn-primary btn-large btn-full"
                disabled={isSubmitting || !formData.agreeTerms}
              >
                {isSubmitting ? 'Processing...' : `Complete Registration - ${webinar.price}`}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Registration;