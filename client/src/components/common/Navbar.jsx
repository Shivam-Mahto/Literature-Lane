import { Button, TextField } from "@mui/material";
import Avatar from "@mui/material/Avatar";

function Navbar() {
  return (
    <div className="w-screen h-[8vh] bg-black flex justify-between">
      <div className="flex justify-center items-center pl-5">
        <h1 className="text-white text-2xl">Literature Lane</h1>
      </div>
      <div className="flex justify-center items-center gap-5 pr-5">
        <Button variant="contained" color="success">
          Publish
        </Button>
        <Avatar src="/broken-image.jpg" />
      </div>
    </div>
  );
}

export default Navbar;
