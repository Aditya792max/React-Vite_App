
import { useState } from 'react';
import axios from 'axios';
import './SignUp.css';

function SignUp() {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          password: ''
     });
     const [loading, setLoading] = useState(false);
     const [message, setMessage] = useState({ text: '', type: '' });

     const handleChange = (e) => {
          const { id, value } = e.target;
          setFormData((prev) => ({
               ...prev,
               [id]: value
          }));
          // Clear messages when user starts typing
          if (message.text) {
               setMessage({ text: '', type: '' });
          }
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          setLoading(true);
          setMessage({ text: '', type: '' });

          try {
               const response = await axios.post('http://localhost:5000/api/register', formData);
               
               if (response.data.success) {
                    setMessage({ 
                         text: 'Account created successfully! You can now login.', 
                         type: 'success' 
                    });
                    setFormData({ name: '', email: '', password: '' });
                    
                    // Redirect to login after 2 seconds
                    setTimeout(() => {
                         window.location.href = '/login';
                    }, 2000);
               }
          } catch (error) {
               const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.';
               setMessage({ text: errorMessage, type: 'error' });
          } finally {
               setLoading(false);
          }
     };

     const navigateToLogin = () => {
          window.location.href = '/login';
     };

     return (
          <div className="signup-container">
               <form id="signup" onSubmit={handleSubmit} className="signup-form">
                    <h2>Create an Account</h2>
                    
                    {message.text && (
                         <div className={`message ${message.type}`}>
                              {message.text}
                         </div>
                    )}
                    
                    <input
                         type="text"
                         id="name"
                         placeholder="Full Name"
                         value={formData.name}
                         onChange={handleChange}
                         required
                         disabled={loading}
                    />
                    <input
                         type="email"
                         id="email"
                         placeholder="Email Address"
                         value={formData.email}
                         onChange={handleChange}
                         required
                         disabled={loading}
                    />
                    <input
                         type="password"
                         id="password"
                         placeholder="Password"
                         value={formData.password}
                         onChange={handleChange}
                         required
                         minLength="6"
                         disabled={loading}
                    />
                    
                    <button type="submit" disabled={loading}>
                         {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                    
                    <br /><br />
                    
                    <button type="button" onClick={navigateToLogin} disabled={loading}>
                         Already have an account? Login
                    </button>
               </form>
          </div>
     );
}

export default SignUp;
