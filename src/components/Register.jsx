import { useState } from 'react';
import axios from 'axios';

function Register() {
    // 1. STATE (The Memory) 🧠
    // specific variables to hold what the user types.
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    // 2. THE FUNCTION (The Action) 🎬
    // This runs when the user clicks "Register"
    const handleRegister = async (e) => {
        e.preventDefault(); // Stop the form from reloading the page

        try {
            // Send data to YOUR deployed backend
            // Note: Change the URL if you want to test locally
            const response = await axios.post("https://auth-backend-2nx2.onrender.com/register", {
                username: username,
                password: password
            });

            setMessage("✅ Registration Successful!");
        } catch (error) {
            setMessage("❌ Registration Failed. Try a different username.");
        }
    };

    return (
        <div style={{ border: "1px solid #ccc", padding: "20px", margin: "20px", borderRadius: "10px" }}>
            <h2>Register New User</h2>
            
            <form onSubmit={handleRegister}>
                {/* USERNAME INPUT */}
                <input 
                    type="text" 
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />
                <br /><br />

                {/* PASSWORD INPUT */}
                <input 
                    type="password" 
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <br /><br />

                <button type="submit">Register</button>
            </form>

            {/* MESSAGE AREA */}
            <p>{message}</p>
        </div>
    );
}

export default Register;