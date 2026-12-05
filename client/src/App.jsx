import "./App.css";
import Blog from "./components/Blog/Blog";
import CreateBlog from "./components/Blog/CreateBlog";
import Navbar from "./components/common/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <CreateBlog />
    </>
  );
}

export default App;
