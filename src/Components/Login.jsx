import { useState } from "react";
import "./Login.css";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  // const [dark, setDark] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleLogin(e) {
    e.preventDefault();
    alert(`Username: ${username}\nPassword: ${password}`);
  }

  return (
    <div className= "container">
      <div className="login-box">
        <h1 className="logo">Instagram</h1>

        {/* Dark mode toggle
        <button onClick={() => setDark(!dark)}>🌙</button> */}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Phone number, Username, Or Email"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          <button className="login-btn" type="submit">
            Log in
          </button>
        </form>

        <div className="or">OR</div>

        <button className="fb-btn" onClick={handleLogin}>Log in with Facebook</button>

        <p className="forgot">Forgot password?</p>

        <div className="signup-box">
          <span>Don't have an account?</span>
          <button className="signup-link"> Sign up</button>
        </div>
      </div>
    </div>
  );
}




