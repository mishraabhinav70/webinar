import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, Users, Star, Filter, Search, Play, ArrowRight } from 'lucide-react';
import { webinars, categories, levels } from '../data/webinars';
import './Home.css';

const Home = () => {
  const [filteredWebinars, setFilteredWebinars] = useState(webinars);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All Levels');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let filtered = webinars;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(webinar => webinar.category === selectedCategory);
    }

    // Filter by level
    if (selectedLevel !== 'All Levels') {
      filtered = filtered.filter(webinar => webinar.level === selectedLevel);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(webinar =>
        webinar.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        webinar.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        webinar.speaker.toLowerCase().includes(searchTerm.toLowerCase()) ||
        webinar.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredWebinars(filtered);
  }, [selectedCategory, selectedLevel, searchTerm]);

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

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title fade-in-up">
                Learn from Industry Experts in 
                <span className="gradient-text"> Interactive Webinars</span>
              </h1>
              <p className="hero-description fade-in-up">
                Join thousands of professionals in our live webinars. Gain valuable insights, 
                network with peers, and advance your career with expert-led sessions.
              </p>
              <div className="hero-stats fade-in-up">
                <div className="stat">
                  <span className="stat-number">50K+</span>
                  <span className="stat-label">Participants</span>
                </div>
                <div className="stat">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Expert Speakers</span>
                </div>
                <div className="stat">
                  <span className="stat-number">95%</span>
                  <span className="stat-label">Satisfaction Rate</span>
                </div>
              </div>
              <div className="hero-actions fade-in-up">
                <Link to="/register/1" className="btn btn-primary btn-large">
                  <Play size={20} />
                  Join Next Webinar
                </Link>
                <Link to="#webinars" className="btn btn-outline btn-large">
                  Browse All Webinars
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
            <div className="hero-image fade-in-up">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop" 
                alt="Webinar presentation"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Webinar */}
      <section className="featured-webinar py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2>Featured Webinar</h2>
            <p>Don't miss our most popular upcoming session</p>
          </div>
          <div className="featured-card card">
            <div className="featured-content">
              <div className="featured-image">
                <img src={webinars[0].image} alt={webinars[0].title} />
                <div className="featured-badge">Featured</div>
              </div>
              <div className="featured-info">
                <div className="featured-meta">
                  <span className="category-badge">{webinars[0].category}</span>
                  <span className="level-badge">{webinars[0].level}</span>
                </div>
                <h3>{webinars[0].title}</h3>
                <p>{webinars[0].description}</p>
                <div className="speaker-info">
                  <img src={webinars[0].speakerImage} alt={webinars[0].speaker} />
                  <div>
                    <strong>{webinars[0].speaker}</strong>
                    <span>{webinars[0].speakerTitle}</span>
                  </div>
                </div>
                <div className="webinar-details">
                  <div className="detail">
                    <Calendar size={16} />
                    <span>{formatDate(webinars[0].date)}</span>
                  </div>
                  <div className="detail">
                    <Clock size={16} />
                    <span>{webinars[0].time} ({webinars[0].duration})</span>
                  </div>
                  <div className="detail">
                    <Users size={16} />
                    <span>{webinars[0].attendees.toLocaleString()} registered</span>
                  </div>
                </div>
                <div className="featured-actions">
                  <Link to={`/register/${webinars[0].id}`} className="btn btn-primary">
                    Register Now - {webinars[0].price}
                  </Link>
                  <Link to={`/webinar/${webinars[0].id}`} className="btn btn-secondary">
                    Learn More
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Webinars Section */}
      <section id="webinars" className="webinars-section py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2>Upcoming Webinars</h2>
            <p>Choose from our diverse range of expert-led sessions</p>
          </div>

          {/* Filters */}
          <div className="filters mb-4">
            <div className="search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Search webinars..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <div className="filter-item">
                <Filter size={16} />
                <select 
                  value={selectedCategory} 
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="filter-item">
                <select 
                  value={selectedLevel} 
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  {levels.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Webinars Grid */}
          <div className="webinars-grid grid grid-3">
            {filteredWebinars.map(webinar => (
              <div key={webinar.id} className="webinar-card card">
                <div className="webinar-image">
                  <img src={webinar.image} alt={webinar.title} />
                  <div className="webinar-price">{webinar.price}</div>
                </div>
                <div className="webinar-content">
                  <div className="webinar-meta">
                    <span className="category-badge">{webinar.category}</span>
                    <span className="level-badge">{webinar.level}</span>
                  </div>
                  <h3 className="webinar-title">{webinar.title}</h3>
                  <p className="webinar-description">{webinar.description}</p>
                  
                  <div className="speaker-info">
                    <img src={webinar.speakerImage} alt={webinar.speaker} />
                    <div>
                      <strong>{webinar.speaker}</strong>
                      <span>{webinar.speakerTitle}</span>
                    </div>
                  </div>

                  <div className="webinar-details">
                    <div className="detail">
                      <Calendar size={14} />
                      <span>{formatDate(webinar.date)}</span>
                    </div>
                    <div className="detail">
                      <Clock size={14} />
                      <span>{webinar.time}</span>
                    </div>
                  </div>

                  <div className="attendance-bar">
                    <div className="attendance-info">
                      <Users size={14} />
                      <span>{webinar.attendees.toLocaleString()} / {webinar.maxAttendees.toLocaleString()}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${getAttendancePercentage(webinar.attendees, webinar.maxAttendees)}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="webinar-actions">
                    <Link to={`/register/${webinar.id}`} className="btn btn-primary btn-small">
                      Register
                    </Link>
                    <Link to={`/webinar/${webinar.id}`} className="btn btn-outline btn-small">
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredWebinars.length === 0 && (
            <div className="no-results text-center py-5">
              <h3>No webinars found</h3>
              <p>Try adjusting your search criteria or filters</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;