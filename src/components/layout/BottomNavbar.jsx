import { useState } from 'react';
import './BottomNav.css';

// Icon components
const MessagesIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" />
  </svg>
);

const RoomsIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 9V7a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M4 21a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H4z" />
    <rect x="14" y="9" width="8" height="12" rx="2" />
  </svg>
);

const StoriesIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10" />
    <polygon points="10 8 16 12 10 16 10 8" />
  </svg>
);

const MarketplaceIcon = ({ active }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M20 12v10H4V12" />
    <path d="M22 7H2v5h20V7z" />
    <path d="M12 22V7" />
    <path d="M7 7h10" />
    <circle cx="12" cy="7" r="3" />
  </svg>
);

function BottomNav() {
  const [activeTab, setActiveTab] = useState('messages');

  const navItems = [
    { 
      id: 'messages', 
      label: 'Messages', 
      icon: MessagesIcon,
      notification: 3
    },
    { 
      id: 'rooms', 
      label: 'Rooms', 
      icon: RoomsIcon,
      notification: 0
    },
    { 
      id: 'stories', 
      label: 'Stories', 
      icon: StoriesIcon,
      notification: 12
    },
    { 
      id: 'marketplace', 
      label: 'Marketplace', 
      icon: MarketplaceIcon,
      notification: 0
    }
  ];

  return (
    <div className="bottom">
      <div className="bottom-nav">
        <ul className="navigations"> 
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li className='bottom-item' key={item.id}>
                <a 
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <div className="nav-icon">
                    <Icon active={isActive} />
                  </div>
                  <span className="nav-text">{item.label}</span>
                  {item.notification > 0 && (
                    <span className="nav-notification">{item.notification}</span>
                  )}
                </a>
              </li>
            );
          })}
        </ul>  
      </div>
    </div>
  );
}

export default BottomNav;