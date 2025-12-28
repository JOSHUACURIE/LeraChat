import { useEffect } from "react";
import './Auth.css';

export const Step3 = ({ formData, onChange, avatarPreview, onBack, countries, onSubmit }) => {
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSubmit) {
            onSubmit();
        }
    };

    return (
        <div className="signup-container">
            <div className="glass-card">
                <div className="glass-header">
                    <h1>Complete Your Profile</h1>
                    <p>Step 3 of 3 - Final details</p>
                    
                    <div className="step-indicator">
                        <div className="step-dot"></div>
                        <div className="step-dot"></div>
                        <div className="step-dot active"></div>
                    </div>
                </div>
                
                <div className="card-content">
                    <form className="glass-form" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="lab required">Country</label>
                            <select
                                name="country"
                                value={formData?.country || ""}
                                onChange={onChange}
                                className="glass-select"
                                required
                            >
                                <option value="">Select your country</option>
                                {countries && countries.map((country) => (
                                    <option key={country.code} value={country.code}>
                                        {country.name}
                                    </option>
                                ))}
                            </select>
                            <p className="form-hint">Connect with people in your area</p>
                        </div>
                        
                        <div className="form-group">
                            <label className="lab">Profile Picture</label>
                            <div className="avatar-upload-container">
                                <div className="glass-file-upload">
                                    <input
                                        type="file"
                                        id="profilePicture"
                                        name="profilePicture"
                                        accept="image/*"
                                        onChange={onChange}
                                        hidden
                                    />
                                    <label htmlFor="profilePicture" className="file-upload-label avatar-upload-label">
                                        {avatarPreview ? (
                                            <>
                                                <img 
                                                    src={avatarPreview} 
                                                    alt="Avatar preview" 
                                                    className="avatar-preview-upload"
                                                />
                                                <span className="change-text">Change Photo</span>
                                            </>
                                        ) : (
                                            <>
                                                <span className="upload-icon">📷</span>
                                                <span>Upload Profile Photo</span>
                                            </>
                                        )}
                                    </label>
                                </div>
                                <p className="form-hint">Optional. Max 5MB</p>
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label className="lab">Bio</label>
                            <textarea
                                value={formData?.bio || ""}
                                onChange={onChange}
                                placeholder="Tell us about yourself..."
                                rows={3}
                                maxLength={150}
                                className="glass-input bio-textarea"
                                name="bio"
                            />
                            <div className="char-counter">
                                <span>{formData?.bio?.length || 0}/150</span>
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <div className="glass-checkbox terms-checkbox">
                                <input
                                    type="checkbox"
                                    name="terms"
                                    checked={formData?.terms || false}
                                    onChange={onChange}
                                    id="terms"
                                    required
                                />
                                <label htmlFor="terms" className="terms-label">
                                    I agree to the Terms of Service and Privacy Policy
                                </label>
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
                            Back
                        </button>
                        <button 
                            type="submit" 
                            className="glass-button finish-btn"
                            onClick={handleSubmit}
                            disabled={!formData?.terms || !formData?.country}
                        >
                            Complete Sign Up
                        </button>
                    </div>
                    
                    <p className="glass-link">
                        By completing sign up, you agree to our terms and conditions
                    </p>
                </div>
            </div>
        </div>
    );
};