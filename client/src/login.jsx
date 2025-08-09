
import React, { useState } from "react";
import axios from "axios";
import "./SignUp.css";

function Login() {
     const [formData, setFormData] = useState({
          email: "",
          password: ""
     });
     const [loading, setLoading] = useState(false);
     const [message, setMessage] = useState({ text: '', type: '' });

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData((prev) => ({
               ...prev,
               [name]: value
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
               const response = await axios.post('http://localhost:5000/api/login', formData);
               
               if (response.data.success) {
                    // Store user data in localStorage
                    localStorage.setItem('user', JSON.stringify(response.data.user));
                    
                    setMessage({ 
                         text: `Welcome back, ${response.data.user.name}!`, 
                         type: 'success' 
                    });
                    
                    // Redirect to dashboard after successful login
                    setTimeout(() => {
                         window.location.href = '/dashboard';
                    }, 1500);
               }
          } catch (error) {
               const errorMessage = error.response?.data?.message || 'Login failed. Please try again.';
               setMessage({ text: errorMessage, type: 'error' });
          } finally {
               setLoading(false);
          }
     };

     const navigateToSignup = () => {
          window.location.href = '/register';
     };

     return (
          <div className="signup-container">
               <form className="signup-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    
                    {message.text && (
                         <div className={`message ${message.type}`}>
                              {message.text}
                         </div>
                    )}
                    
                    <input
                         type="email"
                         name="email"
                         placeholder="Email Address"
                         value={formData.email}
                         onChange={handleChange}
                         required
                         disabled={loading}
                    />
                    <input
                         type="password"
                         name="password"
                         placeholder="Password"
                         value={formData.password}
                         onChange={handleChange}
                         required
                         disabled={loading}
                    />
                    
                    <button type="submit" disabled={loading}>
                         {loading ? 'Signing In...' : 'Login'}
                    </button>
                    
                    <br /><br />
                    
                    <button type="button" onClick={navigateToSignup} disabled={loading}>
                         Don't have an account? Sign Up
                    </button>
               </form>
          </div>
     );
}

export default Login;
