import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import './Auth.css';
import { mockAuth } from '../../service/mockAuth';

function Login() {
  const logo = "/logo.png";
  const navigate = useNavigate();
  
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // MockAuth.login() returns a Promise
      const result = await mockAuth.login(credentials.email, credentials.password);
      
      // Check if login was successful
      if (result.success) {
        console.log("Logged in successfully", result.user);
        navigate("/dashboard");
      } else {
        setError(result.error || "Login failed");
      }
    } catch (err) {
      // Handle errors from mockAuth.login()
      console.log("Error: ",err);
      setError(err.message || "An error occurred during login");
    } finally {
      setLoading(false);
    }
  };

  // Optional: Test credentials button
  const fillTestCredentials = () => {
    setCredentials({
      email: "smith@test.com",
      password: "test123"
    });
  };

  return (
    <div className='login-page'> 
      <div className='login-card'> 
        <div className='login-card-header'>
          <div className="login-logo">
            <div className="login-logo-cicle">
              <span className="login-logo-symbo">
                <img src={logo} className='app-logo' alt="Logo" />
              </span>
            </div>
          </div>
          <h1 className="login-title">LeraChat</h1>
          <p className="login-subtitle">Sign in to your account</p>
        </div>

        <div className="login-card-body">
          {/* Display error message */}
          {error && (
            <div className="error-message" style={{
              color: 'red',
              padding: '10px',
              backgroundColor: '#ffe6e6',
              borderRadius: '5px',
              marginBottom: '15px'
            }}>
              {error}
            </div>
          )}
          
          <form className='login-form-fields' onSubmit={handleSubmit}>
            <div className="login-field-group">
              <label className="login-field-label">Email</label>
              <input 
                type='email'  // Changed to email type
                placeholder='smith@test.com' 
                className='login-field-input'
                onChange={handleChange}
                name='email'
                value={credentials.email}
                required
              />
              <p className="login-field-help">Enter your registered email</p>
            </div>
            
            <div className="login-field-group">
              <label className="login-field-label">Password</label>
              <input 
                type='password' 
                placeholder='Enter your password' 
                required 
                className='login-field-input'
                onChange={handleChange}
                name='password'
                value={credentials.password}
              />
              <div className="login-options-row">
                <div className="login-remember-choice">
                  <input type="checkbox" id="remember" />
                  <label htmlFor="remember" className="login-remember-label">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="login-forgot-link">
                  Forgot password?
                </Link>
              </div>
            </div>

            <button 
              type='submit' 
              className='login-submit-button'
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          {/* Test credentials button (for development) */}
          <div style={{ marginTop: '20px', textAlign: 'center' }}>
            <button 
              type="button"
              onClick={fillTestCredentials}
              style={{
                background: '#f0f0f0',
                border: '1px solid #ddd',
                padding: '8px 16px',
                borderRadius: '4px',
                cursor: 'pointer',
                marginBottom: '5px'
              }}
            >
              Fill Test Credentials
            </button>
            <p style={{ fontSize: '12px', color: '#666' }}>
              Test: smith@test.com / test123
            </p>
          </div>
        </div>

        <div className="login-card-footer">
          <p className='login-footer-text'>
            Don't have an account?{' '}
            <Link to='/signup' className="login-signup-link">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;