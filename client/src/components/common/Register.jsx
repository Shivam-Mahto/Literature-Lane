import { Button, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { registerUser } from "../../service/AuthService";
import { useAuth } from "../../context/AuthContext";

function Register() {
  const [isVisible, setIsVisible] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

  const navigateToLogin = () => {
    navigate("/login");
  };

  const showPassword = () => {
    setIsVisible((prev) => !prev);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = await registerUser(name, email, password);
      login(userData);
      navigate("/browse");
    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message ||
          "Could not connect to server. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="w-full h-[92vh] flex items-center justify-center overflow-y-scroll scrollbar-thin">
        <form onSubmit={handleRegister}>
          <div className="min-w-[20vw] flex flex-col gap-4 border border-gray-200 p-4 rounded-md">
            {/* Heading */}
            <div className="mb-4 flex flex-col items-center justify-center gap-2">
              <p className="text-2xl font-medium">Create your account</p>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-2 rounded-md">
                {error}
              </p>
            )}

            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium">
                Name
              </label>
              <input
                className="border border-gray-200 p-2 rounded-md text-sm"
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium">
                Email
              </label>
              <input
                className="border border-gray-200 p-2 rounded-md text-sm"
                id="email"
                type="email"
                placeholder="you@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <div className="relative flex items-center justify-end">
                <input
                  className="w-full border border-gray-200 p-2 rounded-md pr-10"
                  id="password"
                  type={isVisible ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="absolute p-2 cursor-pointer">
                  {isVisible ? (
                    <VisibilityOffIcon onClick={showPassword} />
                  ) : (
                    <VisibilityIcon onClick={showPassword} />
                  )}
                </div>
              </div>
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="text-white text-sm font-medium rounded-sm p-2 cursor-pointer bg-black disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

            <p className="text-sm flex">
              Already have an account?&nbsp;
              <span
                onClick={navigateToLogin}
                className="cursor-pointer font-bold"
              >
                Login
              </span>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

export default Register;
