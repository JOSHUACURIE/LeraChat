import { useState, useEffect, useRef, useCallback } from 'react';
import './BottomNav.css';

// Icon components (keep your existing ones)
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
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  
  // Refs for timeouts and intersection observer
  const scrollTimeoutRef = useRef(null);
  const hideTimeoutRef = useRef(null);
  const touchStartYRef = useRef(0);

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

  // Handle scroll to show/hide bottom nav
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const isMobile = window.innerWidth <= 768;
    
    // Only apply scroll behavior on mobile
    if (!isMobile) {
      setIsVisible(true);
      return;
    }
    
    // Show/hide based on scroll direction
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      // Scrolling DOWN - hide bottom nav
      if (isVisible) {
        setIsVisible(false);
      }
    } else if (currentScrollY < lastScrollY) {
      // Scrolling UP - show bottom nav
      if (!isVisible) {
        setIsVisible(true);
      }
    }
    
    // Check if scrolled for background change
    setIsScrolled(currentScrollY > 50);
    
    setLastScrollY(currentScrollY);
    
    // Clear any existing hide timeout
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
    }
    
    // Auto-hide after 3 seconds of no scrolling
    hideTimeoutRef.current = setTimeout(() => {
      if (currentScrollY > 200 && isVisible) {
        setIsVisible(false);
      }
    }, 3000);
    
    // Debounce scroll events
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    
    scrollTimeoutRef.current = setTimeout(() => {
      // Optional: Show nav when scrolling stops
      if (currentScrollY < 100 && !isVisible) {
        setIsVisible(true);
      }
    }, 150);
  }, [lastScrollY, isVisible]);

  // Handle touch events for mobile
  const handleTouchStart = useCallback((e) => {
    touchStartYRef.current = e.touches[0].clientY;
  }, []);

  const handleTouchMove = useCallback((e) => {
    if (!window.matchMedia('(max-width: 768px)').matches) return;
    
    const touchY = e.touches[0].clientY;
    const touchDiff = touchStartYRef.current - touchY;
    
    // If swiping up (scrolling down)
    if (touchDiff > 10 && isVisible) {
      setIsVisible(false);
    }
    // If swiping down (scrolling up)
    else if (touchDiff < -10 && !isVisible) {
      setIsVisible(true);
    }
  }, [isVisible]);

  // Setup event listeners
  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    
    // Initial check for mobile
    const checkInitialState = () => {
      const isMobile = window.innerWidth <= 768;
      if (!isMobile) {
        setIsVisible(true);
      }
    };
    
    checkInitialState();
    
    // Handle resize
    const handleResize = () => {
      const isMobile = window.innerWidth <= 768;
      if (!isMobile) {
        setIsVisible(true);
      }
    };
    
    window.addEventListener('resize', handleResize);
    
    // Cleanup
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('resize', handleResize);
      
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
    };
  }, [handleScroll, handleTouchStart, handleTouchMove]);

  // Handle tab click - ensure nav stays visible
  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    
    // Show nav when clicking a tab (user interaction)
    if (!isVisible) {
      setIsVisible(true);
      
      // Auto-hide after 2 seconds
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
      }
      
      hideTimeoutRef.current = setTimeout(() => {
        if (window.scrollY > 200) {
          setIsVisible(false);
        }
      }, 2000);
    }
  };

  return (
    <div className={`bottom ${isVisible ? 'visible' : 'hidden'} ${isScrolled ? 'scrolled' : ''}`}>
      <div className="bottom-nav">
        <ul className="navigations"> 
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li className='bottom-item' key={item.id}>
                <a 
                  className={`nav-link ${isActive ? 'active' : ''}`}
                  onClick={() => handleTabClick(item.id)}
                  aria-label={item.label}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleTabClick(item.id);
                    }
                  }}
                >
                  <div className="nav-icon">
                    <Icon active={isActive} />
                    {item.notification > 0 && (
                      <span className="nav-notification-mobile">
                        {item.notification > 9 ? '9+' : item.notification}
                      </span>
                    )}
                  </div>
                  <span className="nav-text">{item.label}</span>
                  {item.notification > 0 && (
                    <span className="nav-notification">
                      {item.notification > 9 ? '9+' : item.notification}
                    </span>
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