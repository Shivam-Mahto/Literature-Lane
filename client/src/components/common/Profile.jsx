import { useState, useRef } from "react";
import { Avatar, TextField, Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useNavigate } from "react-router";
import BookmarkContainer from "./BookmarkContainer";
import { logoutUser } from "../../service/AuthService";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const { logout } = useAuth();

  const [profile, setProfile] = useState({
    name: "Shivam Mahto",
    email: "shivam.mahto@gmail.com",
    bio: "Hi, I'm a software engineer by day, bibliophile by night",
    avatarUrl: "",
  });

  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (err) {
      console.error("Logout failed: ", err);
    } finally {
      logout();
      navigate("/login");
    }
  };

  // Temporary state while editing
  const [draft, setDraft] = useState(profile);
  const fileInputRef = useRef(null);

  const tabs = [
    { id: 1, name: "Published" },
    { id: 2, name: "Bookmarks" },
  ];

  const blogs = [
    {
      id: 1,
      title: "How I design APIs As Senior Developer for better results",
      previewText:
        "The Decision I make before writing a single line of API code",
      user: {
        name: "Shivam Mahto",
        date: "Dec 05, 2026",
      },
    },
  ];

  const handleEditClick = () => {
    setDraft(profile);
    setIsEditing(true);
  };

  const handleCancel = () => {
    setDraft(profile);
    setIsEditing(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    setProfile(draft);
    setIsEditing(false);
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setDraft((prev) => ({ ...prev, avatarUrl: previewUrl }));
  };

  return (
    <div className="w-full h-[92vh] flex items-start justify-center overflow-y-scroll scrollbar-thin">
      <div className="w-[80vw] flex flex-col items-center justify-center gap-4 pt-6">
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleImageChange}
          className="hidden"
        />

        <div
          onClick={() => isEditing && fileInputRef.current?.click()}
          className={`relative rounded-full ${
            isEditing ? "cursor-pointer group" : ""
          }`}
        >
          <Avatar
            src={isEditing ? draft.avatarUrl : profile.avatarUrl}
            sx={{ height: 180, width: 180 }}
          />
          {isEditing && (
            <div className="absolute inset-0 rounded-full bg-black/50 flex items-center justify-center text-white text-sm font-medium opacity-90 group-hover:bg-black/65 transition">
              Change Photo
            </div>
          )}
        </div>

        {!isEditing ? (
          <div className="flex flex-col gap-2 items-center text-center">
            <p className="text-xl font-medium">{profile.name}</p>
            <p className="text-sm text-gray-400">{profile.email}</p>
            <p className="max-w-md text-gray-700">{profile.bio}</p>

            <div className="flex items-center justify-center gap-2 mt-1">
              <Button
                variant="outlined"
                size="small"
                onClick={handleEditClick}
                sx={{
                  textTransform: "none",
                  borderColor: "#d1d5db",
                  color: "#111827",
                  "&:hover": {
                    borderColor: "#111827",
                  },
                }}
              >
                Edit Profile
              </Button>

              <Button
                variant="outlined"
                size="small"
                onClick={handleLogout}
                sx={{
                  textTransform: "none",
                  borderColor: "#fecaca",
                  color: "#dc2626",
                  "&:hover": {
                    borderColor: "#dc2626",
                    backgroundColor: "#fef2f2",
                  },
                }}
              >
                <LogoutIcon fontSize="small" />
                &nbsp; Log out
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSave}
            className="flex flex-col gap-2 items-center w-full max-w-md"
          >
            <TextField
              label="Name"
              size="small"
              fullWidth
              required
              value={draft.name}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, name: e.target.value }))
              }
            />

            <TextField
              label="Bio"
              size="small"
              fullWidth
              multiline
              rows={2}
              value={draft.bio}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, bio: e.target.value }))
              }
            />

            <div className="flex gap-2 mt-1">
              <Button
                type="submit"
                variant="contained"
                size="small"
                sx={{
                  textTransform: "none",
                  backgroundColor: "#111827",
                  "&:hover": { backgroundColor: "#374151" },
                }}
              >
                Save Changes
              </Button>
              <Button
                type="button"
                variant="outlined"
                size="small"
                onClick={handleCancel}
                sx={{
                  textTransform: "none",
                  borderColor: "#d1d5db",
                  color: "#4b5563",
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        )}

        <BookmarkContainer tabs={tabs} blogs={[]} />
      </div>
    </div>
  );
}

export default Profile;
