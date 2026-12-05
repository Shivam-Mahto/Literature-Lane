import { Avatar } from "@mui/material";

function Comment({ name, date, content }) {
  return (
    <>
      <div className="flex flex-col p-2 gap-4 border border-gray-200 rounded">
        <div id="comment-info" className="flex gap-2 items-center">
          <div>
            <Avatar sizes="small" />
          </div>
          <div className="flex flex-col items-start justify-between">
            <p id="name" className="text-sm">
              {name}
            </p>
            <p id="date" className="text-xs">
              {date}
            </p>
          </div>
        </div>
        <div id="comment-content">
          <p1>{content}</p1>
        </div>
      </div>
    </>
  );
}

export default Comment;
