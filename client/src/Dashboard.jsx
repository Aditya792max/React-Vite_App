
import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
     const [user, setUser] = useState(null);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          // Get user data from localStorage
          const userData = localStorage.getItem('user');
          if (userData) {
               setUser(JSON.parse(userData));
          } else {
               // Redirect to login if no user data
               window.location.href = '/login';
          }
          setLoading(false);
     }, []);

     const handleLogout = () => {
          localStorage.removeItem('user');
          window.location.href = '/login';
     };

     if (loading) {
          return <div className="dashboard-container">Loading...</div>;
     }

     return (
          <div className="dashboard-container">
               <div className="dashboard-content">
                    <header className="dashboard-header">
                         <h1>Welcome to Your Dashboard</h1>
                         <button onClick={handleLogout} className="logout-button">
                              Logout
                         </button>
                    </header>
                    
                    {user && (
                         <div className="user-info">
                              <h2>Hello, {user.name}!</h2>
                              <div className="user-details">
                                   <p><strong>Name:</strong> {user.name}</p>
                                   <p><strong>Email:</strong> {user.email}</p>
                                   <p><strong>User ID:</strong> {user.id}</p>
                              </div>
                         </div>
                    )}
                    
                    <div className="dashboard-features">
                         <h3>Dashboard Features</h3>
                         <div className="feature-grid">
                              <div className="feature-card">
                                   <h4>Profile</h4>
                                   <p>Manage your personal information</p>
                              </div>
                              <div className="feature-card">
                                   <h4>Settings</h4>
                                   <p>Customize your preferences</p>
                              </div>
                              <div className="feature-card">
                                   <h4>Analytics</h4>
                                   <p>View your activity statistics</p>
                              </div>
                              <div className="feature-card">
                                   <h4>Support</h4>
                                   <p>Get help when you need it</p>
                              </div>
                         </div>
                    </div>
               </div>
          </div>
     );
}

export default Dashboard;
