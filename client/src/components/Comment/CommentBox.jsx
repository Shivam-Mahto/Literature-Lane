import { Button } from "@mui/material";

function CommentBox() {
  return (
    <>
      <div>
        <div className="w-full flex justify-between gap-4 rounded-2xl">
          <div className="flex flex-col w-full">
            <label
              htmlFor="comment"
              className="text-sm font-semibold text-gray-700 mb-2"
            >
              Leave a comment
            </label>
            <textarea
              id="comment"
              className="w-full border border-gray-400 rounded-xl p-2 outline-none"
              placeholder="What are your thoughts?"
              rows={5}
            ></textarea>
          </div>

          <div className="flex flex-col justify-end">
            <Button
              variant="contained"
              color="success"
              sx={{ textTransform: "none", whiteSpace: "nowrap" }}
            >
              Post comment
            </Button>
          </div>
        </div>
        <p className="mt-1.5 text-xs text-gray">
          Be respectful and keep the conversation friendly.
        </p>
      </div>
    </>
  );
}

export default CommentBox;
