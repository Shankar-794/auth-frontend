import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard'; // Import it

function App() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>AuthX System 🔐</h1>
      
      {/* 1. The Forms */}
      <div style={{ display: "flex", justifyContent: "center", gap: "20px" }}>
        <Register />
        <Login />
      </div>

      <hr style={{ margin: "40px 0" }}/>

      {/* 2. The Protected Area */}
      <Dashboard />

    </div>
  )
}

export default App