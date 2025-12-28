import { useState, useEffect } from 'react';
import './Header.css';
import Search from '../ui/Search';
import { mockAuth } from '../../service/mockAuth';
import { useNavigate } from 'react-router-dom';

// Icon components
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const NotificationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <polyline points="16 17 21 12 16 7" />
    <line x1="21" y1="12" x2="9" y2="12" />
  </svg>
);

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

function Header({ onMenuToggle }) {
  const navigate = useNavigate();
  const [notificationCount, setNotificationCount] = useState(5);
  const [userInitial, setUserInitial] = useState('LW');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const logo = "/logo.png";

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    try {
      const result = mockAuth.logout();
      if (result.success) {
        console.log("Logged out successfully");
        navigate("/");
      }
    } catch (error) {
      console.log("An error has occurred");
      console.log(error);
    }
  };

  const toggleMobileSearch = () => {
    setShowMobileSearch(!showMobileSearch);
  };

  const closeMobileSearch = () => {
    setShowMobileSearch(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    if (onMenuToggle) {
      onMenuToggle(!isMenuOpen);
    }
  };

  const handleNotificationClick = () => {
    // Reset notification count when clicked
    if (notificationCount > 0) {
      setNotificationCount(0);
    }
  };

  return (
    <>
      <div className={`headers ${isScrolled ? 'scrolled' : ''}`}>
        <div className="header-contents">
          <ul className="nav-lists">
         

            {/* Logo */}
            <li className="nav-item logo-items">
              <a href="#" className="nav-link logo-link">
                <img src={logo} alt="ChatApp Logo" />
               
              </a>
            </li>
  {/* Profile */}
              <li className="nav-item profile-item">
              <button className="nav-link profile-link">
                <span className="profile-text">My Profile</span>
                <span className="profile-icon">{userInitial}</span>
              </button>
            </li>
            {/* Desktop Search */}
            <li className="nav-item desktop-search">
              <div className="search-container">
                <Search />
              </div>
            </li>

            {/* Mobile Search Icon */}
            <li className="nav-item mobile-search-icon">
              <button 
                className="mobile-search-button"
                onClick={toggleMobileSearch}
                aria-label="Toggle search"
              >
                <SearchIcon />
              </button>
            </li>

            {/* Notifications */}
            <li className="nav-item">
              <button 
                className="nav-link brand-name notification-container"
                onClick={handleNotificationClick}
                aria-label={`${notificationCount} notifications`}
              >
                <span className="notification-icon">
                  <NotificationIcon />
                  {notificationCount > 0 && (
                    <span className="notification-badge">
                      {notificationCount > 9 ? '9+' : notificationCount}
                    </span>
                  )}
                </span>
                <span className='hidden'>Notifications</span>
              </button>
            </li>

           

              {/* Mobile Menu Button */}
            <li className="nav-item">
              <button 
                className="mobile-menu-button"
                onClick={toggleMenu}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
              >
                <MenuIcon />
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="mobile-search-overlay">
          <div className="mobile-search-container">
            <Search onSearchFocus={closeMobileSearch} />
            <button 
              className="close-search-button"
              onClick={closeMobileSearch}
              aria-label="Close search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="search-overlay-backdrop" onClick={closeMobileSearch}></div>
        </div>
      )}

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-container">
            <div className="mobile-menu-header">
              <div className="mobile-profile">
                <span className="profile-icon large">{userInitial}</span>
                <div className="mobile-profile-info">
                  <h3>My Profile</h3>
                  <p>Online</p>
                </div>
              </div>
              <button 
                className="close-menu-button"
                onClick={toggleMenu}
                aria-label="Close menu"
              >
                ✕
              </button>
            </div>
            
            <nav className="mobile-nav">
              <a href="#" className="mobile-nav-item active">
                <NotificationIcon />
                <span>Messages</span>
                {notificationCount > 0 && (
                  <span className="mobile-badge">{notificationCount}</span>
                )}
              </a>
              <a href="#" className="mobile-nav-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                  <line x1="16" y1="2" x2="16" y2="6"/>
                  <line x1="8" y1="2" x2="8" y2="6"/>
                  <line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                <span>Rooms</span>
              </a>
              <a href="#" className="mobile-nav-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <polygon points="10 8 16 12 10 16 10 8"/>
                </svg>
                <span>Stories</span>
              </a>
              <a href="#" className="mobile-nav-item">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 12v10H4V12"/>
                  <path d="M22 7H2v5h20V7z"/>
                  <path d="M12 22V7"/>
                  <path d="M7 7h10"/>
                  <circle cx="12" cy="7" r="3"/>
                </svg>
                <span>Marketplace</span>
              </a>
            </nav>
            
            <div className="mobile-menu-footer">
              <button 
                className="mobile-logout-button"
                onClick={handleLogout}
              >
                <LogoutIcon />
                <span>Logout</span>
              </button>
            </div>
          </div>
          <div className="menu-overlay-backdrop" onClick={toggleMenu}></div>
        </div>
      )}
    </>
  );
}

export default Header;