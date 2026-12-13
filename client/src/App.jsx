import "./App.css";
import Blog from "./components/Blog/Blog";
import CreateBlog from "./components/Blog/CreateBlog";
import Browse from "./components/Browse/Browse";
import Login from "./components/common/Login";
import Navbar from "./components/common/Navbar";
import Profile from "./components/common/Profile";

function App() {
  return (
    <>
      <Navbar />
      {/* <CreateBlog /> */}
      <Browse />
      {/* <Blog /> */}
      {/* <Profile /> */}
      {/* <Login /> */}
    </>
  );
}

export default App;
