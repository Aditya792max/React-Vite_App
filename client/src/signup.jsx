import { useState } from 'react';
import './SignUp.css'; // Importing external CSS

function SignUp() {
     const [formData, setFormData] = useState({
          name: '',
          email: '',
          password: ''
     });

     const handleChange = (e) => {
          const { id, value } = e.target;
          setFormData((prev) => ({
               ...prev,
               [id]: value
          }));
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          console.log('Form submitted:', formData);

     };

     return (
          <div className="signup-container">
               <form id="login" onSubmit={handleSubmit} className="signup-form">
                    <h2>Create an Account</h2>
                    <input
                         type="text"
                         id="name"
                         placeholder="Name"
                         value={formData.name}
                         onChange={handleChange}
                         required
                    />
                    <input
                         type="email"
                         id="email"
                         placeholder="Email"
                         value={formData.email}
                         onChange={handleChange}
                         required
                    />
                    <input
                         type="password"
                         id="password"
                         placeholder="Password"
                         value={formData.password}
                         onChange={handleChange}
                         required
                    />
                    <button type="submit">Sign Up</button>
                    <br /><br />

                    <button type="button" onClick={() => window.location.href = '/login'}>Login</button>
               </form>
          </div>
     );
}

export default SignUp;