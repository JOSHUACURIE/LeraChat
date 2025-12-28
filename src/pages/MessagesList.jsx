import { useState } from "react"; 
import "./Messages.css" 

export const MessagesList = ({ 
  conversations,           
  activeConversationId,   
  onSelectConversation,   
  isLoading,
  error 
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  
  // Filter conversations based on search
  const filteredConversations = conversations.filter(conv =>
    conv.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Loading state
  if (isLoading) {
    return (
      <div className="message-container">
        <div className="message-card">
          <div className="message-loading">
            <div className="loading-spinner"></div>
            Loading conversations...
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="message-container">
        <div className="message-card">
          <div className="message-error">
            <div className="error-icon">⚠️</div>
            {error}
            <div className="error-subtext">Unable to load conversations</div>
          </div>
        </div>
      </div>
    );
  }

  // Empty state
  if (conversations.length === 0) {
    return (
      <div className="message-container">
        <div className="message-card">
          <div className="message-empty">
            <div className="empty-icon">💬</div>
            No conversations yet
            <div className="empty-subtext">Start a new conversation!</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="message-container">
      <div className="message-card">
        {/* Search Bar */}
        <div className="conversations-search">
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
            aria-label="Search conversations"
          />
        </div>

        {/* Conversation List */}
        {filteredConversations.length === 0 ? (
          <div className="search-empty">
            <div className="empty-icon">🔍</div>
            <h3>No matches found</h3>
            <p className="empty-subtext">Try a different search term</p>
          </div>
        ) : (
          filteredConversations.map((conversation) => {
            const lastMessage = conversation.messages[conversation.messages.length - 1];
            
            return (
              <div 
                className={`message conversation-item ${
                  activeConversationId === conversation.id ? 'active' : ''
                }`}
                key={conversation.id}
                onClick={() => onSelectConversation(conversation.id)}
                aria-label={`Conversation with ${conversation.userName}. ${conversation.unreadCount > 0 ? `${conversation.unreadCount} unread messages.` : ''} Last message: ${lastMessage?.text || 'No messages'}`}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectConversation(conversation.id);
                  }
                }}
              >
                <div className="conversation-header">
                  <div className="conversation-user">
                    {conversation.userName}
                    {conversation.status === 'online' && (
                      <span className="online-dot" aria-label="Online"></span>
                    )}
                  </div>
                  <div className="conversation-time">
                    {formatTime(conversation.lastActivity)}
                  </div>
                </div>
                
                <div className="conversation-preview">
                  {lastMessage?.text || 'No messages'}
                </div>
                
                {/* Unread Badge */}
                {conversation.unreadCount > 0 && (
                  <div className="unread-badge" aria-label={`${conversation.unreadCount} unread messages`}>
                    {conversation.unreadCount > 9 ? '9+' : conversation.unreadCount}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

// Time formatting function
const formatTime = (timestamp) => {
  try {
    const date = new Date(timestamp);
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const isYesterday = new Date(now.setDate(now.getDate() - 1)).toDateString() === date.toDateString();
    
    if (isToday) {
      return date.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
    } else if (isYesterday) {
      return 'Yesterday';
    } else {
      const diffDays = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays < 7) {
        return date.toLocaleDateString([], { weekday: 'short' });
      } else {
        return date.toLocaleDateString([], { 
          month: 'short', 
          day: 'numeric'
        });
      }
    }
  } catch (error) {
    return "Invalid date";
  }
};