import { useState, useRef, useEffect } from 'react';
import './ChatArea.css';

// Icon components
const SendIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="22" y1="2" x2="11" y2="13"></line>
    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
  </svg>
);

const BackIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M12 19l-7-7 7-7"/>
  </svg>
);

const EmojiIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>
  </svg>
);

const PaperclipIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/>
  </svg>
);

const ReadReceiptIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m9 12 2 2 4-4"/>
    <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/>
    <path d="M22 19H2"/>
  </svg>
);

const DeliveredReceiptIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 7c0-1.1.9-2 2-2h10a2 2 0 0 1 2 2v12H5V7Z"/>
    <path d="M22 19H2"/>
  </svg>
);

// Message bubble component
const MessageBubble = ({ message, isCurrentUser, onReply }) => {
  const time = new Date(message.timestamp).toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });

  const getStatusIcon = () => {
    if (!isCurrentUser) return null;
    
    switch (message.status) {
      case 'read':
        return <ReadReceiptIcon />;
      case 'delivered':
        return <DeliveredReceiptIcon />;
      case 'sent':
        return <span className="status-dot sent"></span>;
      default:
        return <span className="status-dot"></span>;
    }
  };

  return (
    <div className={`message-bubble ${isCurrentUser ? 'outgoing' : 'incoming'}`}>
      <div className="message-content" onClick={() => onReply && onReply(message)}>
        <p>{message.text}</p>
        <div className="message-meta">
          <span className="message-time">{time}</span>
          {isCurrentUser && (
            <span className="message-status">
              {getStatusIcon()}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// Main ChatArea component
export const ChatArea = ({ 
  activeConversation, 
  currentUser, 
  onSendMessage,
  onBack,
  isLoading = false,
  isMobile = false 
}) => {
  // LOCAL STATE - Only ChatArea cares about these
  const [messageDraft, setMessageDraft] = useState('');
  const [replyToMessage, setReplyToMessage] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isEmojiPickerOpen, setIsEmojiPickerOpen] = useState(false);
  
  // Refs for scrolling
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const messagesContainerRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages]);

  // Focus input when component mounts or conversation changes
  useEffect(() => {
    if (inputRef.current && activeConversation) {
      inputRef.current.focus();
    }
  }, [activeConversation?.id]);

  // Handle scroll position for showing scroll button
  useEffect(() => {
    const handleScroll = () => {
      if (messagesContainerRef.current) {
        const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
        const isAtBottom = scrollHeight - scrollTop - clientHeight < 100;
        
        // You could set state here for scroll-to-bottom button
        // For now, just auto-scroll if near bottom
        if (isAtBottom) {
          scrollToBottom();
        }
      }
    };

    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (!messageDraft.trim()) return;
    
    const newMessage = {
      id: `msg_${Date.now()}`,
      text: messageDraft,
      senderId: currentUser.id,
      timestamp: new Date().toISOString(),
      type: 'text',
      status: 'sent',
      replyTo: replyToMessage?.id
    };
    
    onSendMessage(activeConversation.id, newMessage);
    setMessageDraft('');
    setReplyToMessage(null);
    setIsEmojiPickerOpen(false);
    
    // Simulate typing indicator (they're typing back)
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleEmojiSelect = (emoji) => {
    setMessageDraft(prev => prev + emoji);
  };

  const handleAttachmentClick = () => {
    // In a real app, this would open file picker
    console.log('Attachment clicked - would open file picker');
  };

  // Loading or no conversation selected
  if (isLoading) {
    return (
      <div className="chat-area loading">
        <div className="loading-spinner"></div>
        <p>Loading conversation...</p>
      </div>
    );
  }

  if (!activeConversation) {
    return (
      <div className="chat-area empty">
        <div className="empty-state">
          <div className="empty-icon">💬</div>
          <h3>No Conversation Selected</h3>
          <p>Select a chat from the list to start messaging</p>
        </div>
      </div>
    );
  }

  // Format last seen time
  const formatLastSeen = () => {
    try {
      const lastSeen = new Date(activeConversation.lastActivity);
      const now = new Date();
      const diffHours = Math.floor((now - lastSeen) / (1000 * 60 * 60));
      
      if (diffHours < 1) {
        const diffMinutes = Math.floor((now - lastSeen) / (1000 * 60));
        return `Last seen ${diffMinutes} minute${diffMinutes !== 1 ? 's' : ''} ago`;
      } else if (diffHours < 24) {
        return `Last seen ${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
      } else {
        return `Last seen ${lastSeen.toLocaleDateString([], { 
          month: 'short', 
          day: 'numeric' 
        })}`;
      }
    } catch (error) {
      return 'Last seen recently';
    }
  };

  return (
    <div className="chat-area">
      {/* Chat Header */}
      <div className="chat-header">
        {/* Show back button only on mobile */}
        {isMobile && (
          <button 
            className="back-button" 
            onClick={onBack}
            aria-label="Back to conversations"
          >
            <BackIcon />
          </button>
        )}
        
        <div className="chat-user-info">
          <div className="user-avatar">
            <img 
              src={activeConversation.userAvatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${activeConversation.userName}`} 
              alt={activeConversation.userName} 
              onError={(e) => {
                e.target.src = `https://api.dicebear.com/7.x/avataaars/svg?seed=${activeConversation.userName}`;
              }}
            />
            {activeConversation.status === 'online' && (
              <span className="online-indicator" title="Online"></span>
            )}
          </div>
          <div className="user-details">
            <h3 className="user-name">{activeConversation.userName}</h3>
            <p className="user-status">
              {isTyping ? (
                <span className="typing-indicator">Typing...</span>
              ) : activeConversation.status === 'online' ? (
                'Online'
              ) : (
                formatLastSeen()
              )}
            </p>
          </div>
        </div>
        
        <div className="chat-actions">
          <button 
            className="action-button"
            aria-label="More options"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1"/>
              <circle cx="19" cy="12" r="1"/>
              <circle cx="5" cy="12" r="1"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div className="messages-container" ref={messagesContainerRef}>
        <div className="messages-list">
          {/* Welcome message for new conversations */}
          {activeConversation.messages.length === 0 && (
            <div className="welcome-message">
              <div className="welcome-content">
                <div className="welcome-icon">👋</div>
                <h4>Start a conversation with {activeConversation.userName}</h4>
                <p>Send your first message to begin chatting</p>
              </div>
            </div>
          )}
          
          {/* Existing messages */}
          {activeConversation.messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              isCurrentUser={message.senderId === currentUser.id}
              onReply={setReplyToMessage}
            />
          ))}
          
          {/* Typing indicator */}
          {isTyping && (
            <div className="typing-bubble incoming">
              <div className="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          )}
          
          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Reply Preview */}
      {replyToMessage && (
        <div className="reply-preview">
          <div className="reply-info">
            <span className="reply-label">Replying to</span>
            <p className="reply-text">{replyToMessage.text}</p>
          </div>
          <button 
            className="cancel-reply"
            onClick={() => setReplyToMessage(null)}
            aria-label="Cancel reply"
          >
            ✕
          </button>
        </div>
      )}

      {/* Message Input */}
      <div className="message-input-container">
        <div className="input-actions">
          <button 
            className="input-action-button"
            onClick={() => setIsEmojiPickerOpen(!isEmojiPickerOpen)}
            aria-label="Toggle emoji picker"
          >
            <EmojiIcon />
          </button>
          <button 
            className="input-action-button"
            onClick={handleAttachmentClick}
            aria-label="Attach file"
          >
            <PaperclipIcon />
          </button>
        </div>
        
        <div className="message-input-wrapper">
          <textarea
            ref={inputRef}
            className="message-input"
            placeholder="Type a message..."
            value={messageDraft}
            onChange={(e) => setMessageDraft(e.target.value)}
            onKeyDown={handleKeyPress}
            rows="1"
            aria-label="Message input"
          />
        </div>
        
        <button 
          className="send-button"
          onClick={handleSend}
          disabled={!messageDraft.trim()}
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </div>

      {/* Emoji Picker (simplified version) */}
      {isEmojiPickerOpen && (
        <div className="emoji-picker">
          <div className="emoji-picker-header">
            <h4>Emojis</h4>
            <button 
              className="close-emoji-picker"
              onClick={() => setIsEmojiPickerOpen(false)}
              aria-label="Close emoji picker"
            >
              ✕
            </button>
          </div>
          <div className="emoji-grid">
            {['😀', '😂', '🥰', '😎', '🤔', '👍', '❤️', '🎉', '🔥', '✨'].map(emoji => (
              <button
                key={emoji}
                className="emoji-button"
                onClick={() => handleEmojiSelect(emoji)}
                aria-label={`Select ${emoji} emoji`}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};