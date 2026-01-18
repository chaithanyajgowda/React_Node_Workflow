import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success) {
        setMessage("Login successful ✅");
        setTimeout(() => navigate("/workflow"), 500);
      } else {
        setMessage("Login failed ❌");
      }
    } catch (error) {
      setMessage("Server error ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-6">Sign in</h2>

        {/* Google Button */}
        <div className="relative mb-3">
          <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 hover:bg-gray-50 transition">
            <span className="font-semibold">G</span>
            <span>Sign in with Google</span>
          </button>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-blue-500">
            Last used
          </span>
        </div>

        {/* GitHub Button */}
        <button className="w-full flex items-center justify-center gap-2 border rounded-md py-2 hover:bg-gray-50 transition mb-6">
          <span>🐙</span>
          <span>Sign in with GitHub</span>
        </button>

        {/* Divider */}
        <div className="flex items-center mb-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-sm text-gray-500">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <div className="flex justify-between text-sm mb-1">
            <label className="font-medium">Password</label>
            <span className="text-blue-500 cursor-pointer hover:underline">
              Forgot password?
            </span>
          </div>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full bg-black text-white py-2 rounded-md mt-4 hover:bg-gray-800 transition"
        >
          Login
        </button>

        {/* Message */}
        {message && (
          <p className="text-center text-sm mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}

export default Login;
