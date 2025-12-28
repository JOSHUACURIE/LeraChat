import { useState, useEffect } from "react";
import "./Messages.css"

export const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    
    
    fetch("/Messages.json")
      .then(res => {
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        return res.json();
      })
      .then(data => {
        setMessages(data.messages);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching messages:", err);
        setError("Failed to load messages");
        setLoading(false);
        
        
        const fallbackMessages = {
          messages: [
            { id: 1, user: "Joshua Juma", message: "Let us do programming today", timestamp: "2025-12-28T06:10:00Z" },
            { id: 2, user: "Vidah Limaya", message: "Idhi Nade Jaduong", timestamp: "2025-12-28T06:11:15Z" },
            { id: 3, user: "Partias Mwende", message: "Long time how have you been", timestamp: "2025-12-28T06:12:30Z" },
            { id: 4, user: "Mary Juma", message: "You know what, Dad is now rich", timestamp: "2025-12-28T06:13:45Z" },
            { id: 5, user: "Jaoko Grace", message: "I will be travelling tomorrow not today kindly", timestamp: "2025-12-28T06:15:00Z" }
          ]
        };
        setMessages(fallbackMessages.messages);
      });
  }, []);

  const formatTime = (timestamp) => {
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const isToday = date.toDateString() === now.toDateString();
      
      if (isToday) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      } else {
        return date.toLocaleDateString([], { 
          month: 'short', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
    } catch (error) {
      return "Invalid date";
    }
  };

  return (
    <div className="message-container">
      <div className="message-card">
        {loading ? (
          <div className="message-loading">
            <div className="loading-spinner"></div>
            Loading messages...
          </div>
        ) : error ? (
          <div className="message-error">
            <div className="error-icon">⚠️</div>
            {error}
            <div className="error-subtext">Showing fallback messages</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="message-empty">
            <div className="empty-icon">💬</div>
            No messages yet
            <div className="empty-subtext">Be the first to send a message!</div>
          </div>
        ) : (
          messages.map((message) => (
            <div 
              className="message" 
              key={message.id}
            >
              <div className="message-header">
                <div className="message-user">
                  {message.user}
                </div>
                <div className="message-time">
                  {formatTime(message.timestamp)}
                </div>
              </div>
              <div className="message-text">
                {message.message}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};