import "./App.css";
import Blog from "./components/Blog/Blog";
import CreateBlog from "./components/Blog/CreateBlog";
import Browse from "./components/common/Browse";
import Navbar from "./components/common/Navbar";

function App() {
  return (
    <>
      <Navbar />
      {/* <CreateBlog /> */}
      <Browse />
      {/* <Blog /> */}
    </>
  );
}

export default App;
