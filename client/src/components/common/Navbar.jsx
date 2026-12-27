import Avatar from "@mui/material/Avatar";
import { useNavigate } from "react-router";
import EditNoteIcon from "@mui/icons-material/EditNote";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  const navigateToProfile = () => {
    navigate("/profile");
  };

  const navigateToHome = () => {
    navigate("/browse");
  };

  const navigateToCreateBlog = () => {
    navigate("/create");
  };

  return (
    <div className="w-screen h-[8vh] bg-black flex justify-between">
      <div
        onClick={navigateToHome}
        className="flex justify-center items-center pl-5 cursor-pointer"
      >
        <h1 className="text-white text-2xl">Literature Lane</h1>
      </div>
      {isAuthenticated && (
        <div className="flex justify-center items-center gap-5 pr-5 cursor-pointer">
          <button
            type="button"
            onClick={navigateToCreateBlog}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-md bg-white text-black text-sm font-medium cursor-pointer"
          >
            <EditNoteIcon fontSize="small" />
            Write
          </button>
          <Avatar onClick={navigateToProfile} src="/broken-image.jpg" />
        </div>
      )}
    </div>
  );
}

export default Navbar;
