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

function App() {
  return (
    <>
      <AuthProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/blog/:id" element={<Blog />} />
          <Route path="/create" element={<CreateBlog />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
