import { Link } from "react-router-dom";
import React from "react";
import Login from "./Login";
import './Auth.css';

export const Step2 = ({ formData, onChange, onBack, onNext }) => {
    const userExists = false;

    if (userExists) {
        return (
            <div>
                <Link to="/"><Login /></Link>
            </div>
        );
    } else {
        return (
            <div className="signup-container">
                <div className="glass-card">
                    <div className="glass-header">
                        <h1>Personal Information</h1>
                        <p>Step 2 of 3 - Tell us about yourself</p>
                        
                        {/* Step Indicator */}
                        <div className="step-indicator">
                            <div className="step-dot"></div>
                            <div className="step-dot active"></div>
                            <div className="step-dot"></div>
                        </div>
                    </div>
                    
                    <div className="card-content">
                        <form className="glass-form">
                            <div className="form-group">
                                <label className="lab required">Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    onChange={onChange}
                                    value={formData?.fullName || ""}
                                    placeholder="Enter your full name"
                                    className="glass-input"
                                />
                                <p className="form-hint">This is how you'll appear on LeraChat</p>
                            </div>
                            
                            <div className="form-group">
                                <label className="lab">Gender</label>
                                <select
                                    name="gender"
                                    onChange={onChange}
                                    value={formData?.gender || ""}
                                    className="glass-select"
                                >
                                    <option value="">Select your gender (Optional)</option>
                                    <option value="male">Male</option>
                                    <option value="female">Female</option>
                                    <option value="other">Other</option>
                                    <option value="prefer-not-to-say">Prefer not to say</option>
                                </select>
                                <p className="form-hint">This helps us personalize your experience</p>
                            </div>
                            
                            <div className="form-group">
                                <label className="lab">Date of Birth</label>
                                <div className="date-input-container">
                                    <input
                                        type="date"
                                        onChange={onChange}
                                        value={formData?.Dob || ""}
                                        className="glass-input"
                                        name="Dob"
                                    />
                                </div>
                                <p className="form-hint">You must be at least 13 years old to use LeraChat</p>
                            </div>
                            

                            <div className="optional-section">
                                <h3 className="optional-heading">
                                    <span className="optional-icon">✨</span>
                                    Optional Information
                                </h3>
                                <p className="optional-description">
                                    Adding more details helps us connect you with relevant people and content.
                                </p>
                                
                                <div className="form-group optional">
                                    <label className="lab">Location</label>
                                    <input
                                        type="text"
                                        name="location"
                                        onChange={onChange}
                                        value={formData?.location || ""}
                                        placeholder="City, Country (Optional)"
                                        className="glass-input"
                                    />
                                </div>
                                
                                <div className="form-group optional">
                                    <label className="lab">Profession</label>
                                    <input
                                        type="text"
                                        name="profession"
                                        onChange={onChange}
                                        value={formData?.profession || ""}
                                        placeholder="What do you do? (Optional)"
                                        className="glass-input"
                                    />
                                </div>
                            </div>
                        </form>
                    </div>
                    
                    <div className="card-footer">
                      
                        <div className="navigation-btns">
                            <button 
                                type="button" 
                                className="glass-button glass-button-secondary" 
                                onClick={onBack}
                            >
                                ← Back
                            </button>
                            <button 
                                type="button" 
                                className="glass-button next-btn" 
                                onClick={onNext}
                            >
                                Continue
                            </button>
                        </div>
                        
                        <p className="glass-link">
                            Need help? <Link to="/contact">Contact Support</Link>
                        </p>
                    </div>
                </div>
            </div>
        );
    }
};