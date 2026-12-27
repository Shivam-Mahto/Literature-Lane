import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import Blog from "./components/Blog/Blog";
import CreateBlog from "./components/Blog/CreateBlog";
import Browse from "./components/Browse/Browse";
import LandingPage from "./components/common/LandingPage";
import Login from "./components/common/Login";
import Navbar from "./components/common/Navbar";
import Profile from "./components/common/Profile";
import Register from "./components/common/Register";
import { AuthProvider } from "./context/AuthContext";
import { GuestRoute, ProtectedRoute } from "./components/common/RouteGuards";

function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
        <Routes>
          {/* Public routes — anyone can visit */}
          <Route path="/browse" element={<Browse />} />
          <Route path="/blog/:id" element={<Blog />} />

          {/* Protected routes — must be logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/create" element={<CreateBlog />} />
            <Route path="/profile" element={<Profile />} />
          </Route>

          {/* Guest-only routes — only logged out users can see*/}
          <Route element={<GuestRoute />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
