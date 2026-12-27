import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { useAuth } from "../../context/AuthContext";
import { loginUser } from "../../service/AuthService";

function Login() {
  const [isVisible, setIsVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const navigate = useNavigate();

  const navigateToRegister = () => {
    navigate("/register");
  };

  const showPassword = () => {
    setIsVisible((prev) => !prev);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userData = await loginUser(email, password);
      console.log("Logged in: " + userData);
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
        <form onSubmit={handleLogin}>
          <div className="min-w-[20vw] flex flex-col gap-4 border border-gray-200 p-4 rounded-md">
            {/* Heading */}
            <div className="mb-4 flex flex-col items-center justify-center gap-2">
              <p className="text-2xl font-medium">Login</p>
              <p className="text-xs text-gray-600">
                Welcome back to Literature Lane!
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-xs text-red-600 bg-red-50 border border-red-200 p-2 rounded-md">
                {error}
              </p>
            )}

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
                <div className="absolute p-2">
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
              {loading ? "Signing In..." : "Sign In"}
            </button>

            <p className="text-sm flex">
              New to Literature Lane?&nbsp;
              <span
                onClick={navigateToRegister}
                className="cursor-pointer font-bold"
              >
                Register
              </span>
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;
