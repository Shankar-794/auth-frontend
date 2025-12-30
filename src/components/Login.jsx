import { useState } from 'react';
import axios from 'axios';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            // 1. Send Login Request
            const response = await axios.post("https://auth-backend-2nx2.onrender.com/login", {
                username,
                password
            });

            // 2. SAVE THE TOKEN (The most important part!) 💾
            // 'localStorage' is a simple database built into your browser.
            localStorage.setItem("token", response.data.token);

            setMessage("✅ Login Successful! Token saved.");
            console.log("Your Token is:", response.data.token);
            
        } catch (error) {
            setMessage("❌ Login Failed. Check credentials.");
        }
    };

    return (
        <div style={{ border: "1px solid #007bff", padding: "20px", margin: "20px", borderRadius: "10px" }}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input 
                    type="text" placeholder="Username"
                    value={username} onChange={(e) => setUsername(e.target.value)}
                />
                <br /><br />
                <input 
                    type="password" placeholder="Password"
                    value={password} onChange={(e) => setPassword(e.target.value)}
                />
                <br /><br />
                <button type="submit">Login</button>
            </form>
            <p>{message}</p>
        </div>
    );
}

export default Login;