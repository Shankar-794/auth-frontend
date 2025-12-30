import { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
    const [secretMessage, setSecretMessage] = useState("");
    const [userId, setUserId] = useState("");

    // This runs AUTOMATICALLY when the page loads
    useEffect(() => {
        const fetchProtectedData = async () => {
            
            // 1. Get the token from the "pocket"
            const token = localStorage.getItem("token");

            // 2. If no token, stop right here
            if (!token) {
                setSecretMessage("🔒 Access Denied. Please Login first.");
                return;
            }

            try {
                // 3. The Critical Step: Attach Token to Request
                const response = await axios.get("https://auth-backend-2nx2.onrender.com/dashboard", {
                    headers: {
                        Authorization: token // We show the ID card here
                    }
                });

                // 4. If success, show the data
                setSecretMessage(response.data.message);
                setUserId("User ID: " + response.data.user_id);

            } catch (error) {
                setSecretMessage("❌ Invalid or Expired Token!");
            }
        };

        fetchProtectedData();
    }, []); // The empty [] means "Run this only once"

    return (
        <div style={{ border: "2px dashed #28a745", padding: "20px", margin: "20px", borderRadius: "10px" }}>
            <h2>🚀 VIP Dashboard</h2>
            <h3>{secretMessage}</h3>
            <p>{userId}</p>
        </div>
    );
}

export default Dashboard;