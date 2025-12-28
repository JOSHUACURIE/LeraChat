import { useState } from 'react';
import './Header.css';
import Search from '../ui/Search';
import { mockAuth } from '../../service/mockAuth';
import { useNavigate } from 'react-router-dom';

// Icon Components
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

function Header() {
  const navigate = useNavigate();
  const [notificationCount, setNotificationCount] = useState(5);
  const [userInitial] = useState('JD'); // This could come from auth context

  const logo = "/logo.png";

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

  return (
    <div className="headers">
      <div className="header-contents">
        <ul className="nav-lists">
          {/* Logo */}
          <li className="nav-item logo-items">
            <a href="#" className="nav-link logo-link">
              <img src={logo} alt="Logo" />
            </a>
          </li>

          {/* Search Bar */}
          <li className="nav-item">
            <div className="search-container">
              <Search />
            </div>
          </li>

          {/* Notifications */}
          <li className="nav-item">
            <a href="#" className="nav-link brand-name notification-container">
              <span className="notification-icon">
                <NotificationIcon />
                {notificationCount > 0 && (
                  <span className="notification-badge">
                    {notificationCount > 9 ? '9+' : notificationCount}
                  </span>
                )}
              </span>
              <span>Notifications</span>
            </a>
          </li>

          {/* Profile */}
          <li className="nav-item profile-item">
            <a href="#" className="nav-link profile-link">
              <span className="profile-text">My Profile</span>
              <span className="profile-icon">{userInitial}</span>
            </a>
          </li>

          {/* Logout Button */}
          <li className="nav-item">
            <button type="button" className="logout-button" onClick={handleLogout}>
              <LogoutIcon />
              Logout
            </button>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Header;