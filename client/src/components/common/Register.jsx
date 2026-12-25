import { Button, TextField } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useState } from "react";
import { useNavigate } from "react-router";

function Register() {
  const [isVisible, setIsVisible] = useState(0);

  const navigate = useNavigate();

  const navigateToLogin = () => {
    navigate("/login");
  };

  const showPassword = () => {
    console.log(isVisible);
    setIsVisible((isVisible) => {
      return !isVisible;
    });
  };

  return (
    <>
      <div className="w-full h-[92vh] flex items-center justify-center overflow-y-scroll scrollbar-thin">
        <div className="min-w-[20vw] flex flex-col gap-4 border border-gray-200 p-4 rounded-md">
          {/* Heading */}
          <div className="mb-4 flex flex-col items-center justify-center gap-2">
            <p className="text-2xl font-medium">Create your account</p>
          </div>

          {/* Name */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm font-medium">
              Name
            </label>
            <input
              className="border border-gray-200 p-2 rounded-md text-sm"
              id="name"
              type="text"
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
            className="text-white text-sm font-medium rounded-sm p-2 cursor-pointer bg-black"
          >
            Sign Up
          </button>

          <p className="text-sm flex">
            Already have an account?&nbsp;
            <p onClick={navigateToLogin} className="cursor-pointer font-bold">
              Login
            </p>
          </p>
        </div>
      </div>
    </>
  );
}

export default Register;
