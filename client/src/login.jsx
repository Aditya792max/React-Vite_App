import React, { useState } from "react";
import "./SignUp.css"; // Reuse same styling for consistency

function Login() {
     const [formData, setFormData] = useState({
          email: "",
          password: ""
     });

     const handleChange = (e) => {
          const { name, value } = e.target;
          setFormData((prev) => ({
               ...prev,
               [name]: value
          }));
     };

     const handleSubmit = (e) => {
          e.preventDefault();
          console.log("Login data:", formData);

          // Example: send to backend
          // fetch("/api/login", {
          //   method: "POST",
          //   headers: { "Content-Type": "application/json" },
          //   body: JSON.stringify(formData)
          // });
     };

     return (
          <div className="signup-container">
               <form className="signup-form" onSubmit={handleSubmit}>
                    <h2>Login</h2>
                    <input
                         type="email"
                         name="email"
                         placeholder="Email"
                         value={formData.email}
                         onChange={handleChange}
                         required
                    />
                    <input
                         type="password"
                         name="password"
                         placeholder="Password"
                         value={formData.password}
                         onChange={handleChange}
                         required
                    />
                    <button type="submit">Login</button>
               </form>
          </div>
     );
}

export default Login;