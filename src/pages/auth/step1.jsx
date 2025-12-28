import { Link } from "react-router-dom";
import './Auth.css';

export const Step1 = ({ onNext }) => {
    const logo = "/logo.png";
    
    return (
        <div className="signup-container">
            <div className="glass-card">
                <div className="glass-header">
                    <div className="logo-container">
                        {/* Fallback logo if image doesn't load */}
                        {logo ? (
                            <img src={logo} alt="LeraChat Logo" className="app-logo" 
                                 onError={(e) => {
                                     e.target.style.display = 'none';
                                     e.target.parentElement.innerHTML = '<div class="app-logo-placeholder"><span class="logo-icon">💬</span></div>';
                                 }} 
                            />
                        ) : (
                            <div className="app-logo-placeholder">
                                <span className="logo-icon">💬</span>
                            </div>
                        )}
                    </div>
                    <h1>Get started with LeraChat</h1>
                    <p>Expand your network. Meet friends, workmates, and clients in one place.</p>
                    
                    {/* Step Indicator */}
                    <div className="step-indicator">
                        <div className="step-dot active"></div>
                        <div className="step-dot"></div>
                        <div className="step-dot"></div>
                    </div>
                </div>
                
                <div className="card-content">
                    <div className="features-list">
                        <div className="feature-item">
                            <span className="feature-icon">👥</span>
                            <span className="feature-text">Connect with friends & colleagues</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">💬</span>
                            <span className="feature-text">Real-time messaging</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">🔒</span>
                            <span className="feature-text">Secure & private chats</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">📱</span>
                            <span className="feature-text">Mobile & desktop apps</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">🌍</span>
                            <span className="feature-text">Global community</span>
                        </div>
                    </div>
                    
                    <div className="divider">
                        <span>Get started in 3 simple steps</span>
                    </div>
                    
                    <div className="steps-guide">
                        <div className="step-guide-item">
                            <div className="step-number">1</div>
                            <div className="step-guide-content">
                                <h4>Basic Information</h4>
                                <p>Enter your phone number to begin</p>
                            </div>
                        </div>
                        <div className="step-guide-item">
                            <div className="step-number">2</div>
                            <div className="step-guide-content">
                                <h4>Personal Details</h4>
                                <p>Tell us a bit about yourself</p>
                            </div>
                        </div>
                        <div className="step-guide-item">
                            <div className="step-number">3</div>
                            <div className="step-guide-content">
                                <h4>Complete Profile</h4>
                                <p>Add location, bio, and profile picture</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="card-footer">
                    <button 
                        className="glass-button continue-btn" 
                        type="button" 
                        onClick={onNext}
                    >
                        Continue
                    </button>
                  
                    
                    <p className="glass-link">
                        Already have an account? <Link to="/">Sign In</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};