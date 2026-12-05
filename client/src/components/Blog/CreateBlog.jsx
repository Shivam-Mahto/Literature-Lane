import { Button } from "@mui/material";
import Editor from "./Editor";
import PreviewSection from "./PreviewSection";

function CreateBlog() {
  return (
    <>
      <div className="w-full h-[92vh] flex items-start justify-center overflow-y-scroll scrollbar-thin">
        <div className="w-[80vw] min-h-[50vh] h-max flex flex-col gap-8 p-4">
          <input
            type="text"
            className="text-6xl font-bold focus:outline-none border-l pl-[57px] placeholder:text-gray placeholder:opacity-50 placeholder:italic placeholder:font-medium"
            placeholder="Title"
          ></input>
          <div className="w-full min-h-[50vh] border-l p-1">
            <Editor />
          </div>
          <PreviewSection />
          <div>
            <Button
              variant="contained"
              color="success"
              sx={{ textTransform: "none", whiteSpace: "nowrap" }}
            >
              Publish
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default CreateBlog;
