import { useState,useEffect } from "react";
import Header from "../components/layout/Header";
import { ChatArea } from "./ChatArea";
import {  MessagesList } from "./MessagesList";
import BottomNav from '../components/layout/BottomNavbar'
import './Dashboard.css'

function Dashboard() {
  // FEATURE STATE - Shared across chat feature
  const [conversations, setConversations] = useState([]);
  const [activeConversationId, setActiveConversationId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobileChatActive, setIsMobileChatActive] = useState(false);
  const [initialRender, setInitialRender] = useState(true);
  
  // Define currentUser HERE (was missing!)
  const [currentUser] = useState({
    id: "current_user",
    name: "My Profile",
    avatar: "/avatars/me.jpg",
    status: "online"
  });
  
  // Detect mobile
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  
  // Fetch conversations from your JSON
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/Messages.json');
        
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Use the conversations from your updated JSON
        setConversations(data.conversations || []);
        setError(null);
        
      } catch (err) {
        setError(err.message);
        console.error('Error fetching conversations:', err);
        
        // Fallback empty conversations
        setConversations([]);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchConversations();
  }, []);
  
  // Handle conversation selection (WhatsApp-style on mobile)
  const handleSelectConversation = (conversationId) => {
    setActiveConversationId(conversationId);
    
    // On mobile, switch to chat view
    if (isMobile) {
      setIsMobileChatActive(true);
    }
    
    // Mark conversation as read
    setConversations(prev => 
      prev.map(conv => 
        conv.id === conversationId 
          ? { ...conv, unreadCount: 0 }
          : conv
      )
    );
  };
  
  // Handle sending a new message
  const handleSendMessage = (conversationId, newMessage) => {
    setConversations(prev =>
      prev.map(conv =>
        conv.id === conversationId
          ? {
              ...conv,
              messages: [...conv.messages, newMessage],
              lastActivity: new Date().toISOString(),
              // If sending to someone else, increment their unread count
              unreadCount: conv.userId === currentUser.id 
                ? 0 
                : (conv.unreadCount || 0) + 1
            }
          : conv
      )
    );
  };
  
  // Handle back from chat (mobile)
  const handleBackFromChat = () => {
    setIsMobileChatActive(false);
    // Keep the conversation active for desktop
    if (isMobile) {
      // Optional: setActiveConversationId(null);
    }
  };
  
  // Handle window resize for mobile detection
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      
      // If switching to desktop while in mobile chat view, reset
      if (!mobile && isMobileChatActive) {
        setIsMobileChatActive(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileChatActive]);
  
  // Remove initial render class after first render
  useEffect(() => {
    const timer = setTimeout(() => {
      setInitialRender(false);
    }, 100);
    return () => clearTimeout(timer);
  }, []);
  
  // Find active conversation
  const activeConversation = conversations.find(
    conv => conv.id === activeConversationId
  );
  
  // Loading state
  if (isLoading) {
    return (
      <div className="dashboard dashboard-loading">
        <div className="dashboard-loading-spinner"></div>
      </div>
    );
  }
  
  // Error state
  if (error) {
    return (
      <div className="dashboard dashboard-error">
        <div className="dashboard-error-icon">⚠️</div>
        <h3>Failed to load conversations</h3>
        <p>{error}</p>
        <button 
          className="retry-button"
          onClick={() => window.location.reload()}
        >
          Retry
        </button>
      </div>
    );
  }
  
  return (
    <div className={`dashboard ${initialRender ? 'initial-render' : ''} ${isMobileChatActive ? 'chat-active' : ''}`}>
      <Header />
      
      <div className="dashboard-content">
        {/* Messages List - Shows always on desktop, conditionally on mobile */}
        <div className="messages-list-container">
          <MessagesList
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={handleSelectConversation}
            isLoading={isLoading}
            error={error}
            isMobile={isMobile}
          />
        </div>
        
        {/* Chat Area - Shows always on desktop, conditionally on mobile */}
        <div className="chat-area-container">
          <ChatArea
            activeConversation={activeConversation}
            currentUser={currentUser}
            onSendMessage={handleSendMessage}
            onBack={handleBackFromChat}
            isLoading={isLoading}
            isMobile={isMobile}
          />
        </div>
      </div>
      
      <BottomNav activeTab="messages" />
    </div>
  );
}

export default Dashboard;