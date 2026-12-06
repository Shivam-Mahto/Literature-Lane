import { Avatar, Button } from "@mui/material";

function BlogUserInfo({ user }) {
  return (
    <div className="w-full flex items-center justify-between">
      <div className="w-max flex items-center justify-center gap-4">
        <Avatar></Avatar>
        <p>{user.name}</p>
        <Button
          variant="outlined"
          size="small"
          sx={{ textTransform: "none", whiteSpace: "nowrap" }}
        >
          Follow
        </Button>
      </div>
      <p>{user.date}</p>
    </div>
  );
}

export default BlogUserInfo;
