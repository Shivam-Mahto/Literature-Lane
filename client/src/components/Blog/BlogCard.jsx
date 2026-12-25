import { Avatar, Button } from "@mui/material";
import blogImage from "../../assets/Gemini_Generated_Image_1sd1d1sd1d1sd1d1.png";
import BlogUserInfo from "./BlogUserInfo";
import { useNavigate } from "react-router";
function BlogCard({ title, previewText, user, img }) {
  const navigate = useNavigate();

  const navigateToBlog = () => {
    navigate("/blog/1");
  };

  return (
    <>
      <div className="w-[80%] p-2 flex flex-col border border-gray-200">
        <div className="flex gap-4 justify-between">
          <div onClick={navigateToBlog} className="w-[60%] cursor-pointer">
            <h1 className="font-semibold text-xl">{title}</h1>
            <p>{previewText}</p>
          </div>
          <img
            src={blogImage}
            alt="Blog Cover"
            className="w-1/4 h-1/5 bg-red-200"
          />
        </div>
        <BlogUserInfo user={user} />
      </div>
    </>
  );
}

export default BlogCard;
