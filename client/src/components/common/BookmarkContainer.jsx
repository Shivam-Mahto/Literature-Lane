import { Divider, Pagination } from "@mui/material";
import { useState } from "react";
import BlogCard from "../Blog/BlogCard";

function BookmarkContainer({ tabs, blogs }) {
  const [activeTab, setActiveTab] = useState(tabs ? tabs[0]?.id : 0);

  const changeTab = (id) => {
    setActiveTab(id);
  };

  return (
    <>
      <div className="w-[80vw] flex flex-col p-4">
        {/* Top section */}
        <div
          id="topSection"
          className="w-full flex gap-4 items-center justify-center"
        >
          {tabs.map((tab) => {
            return (
              <div
                key={tab.id}
                className={`${tab.id == activeTab ? "border-b-2" : "border-none"} p-2 cursor-pointer`}
                onClick={() => changeTab(tab.id)}
              >
                {tab.name}
              </div>
            );
          })}
        </div>

        <Divider />

        {blogs.length > 0 ? (
          <div
            id="blogs-container"
            className=" flex flex-col items-center justify-between gap-4 pt-8 pb-8"
          >
            {blogs.map((blog) => {
              return (
                <BlogCard
                  key={blog.id}
                  title={blog.title}
                  previewText={blog.previewText}
                  user={blog.user}
                />
              );
            })}
          </div>
        ) : (
          <p className="flex justify-center items-center font-medium text-sm p-2">
            Nothing Published
          </p>
        )}

        {blogs.length > 0 && <Divider />}

        <div className="flex items-center justify-center p-2">
          {blogs.length > 0 && <Pagination count={10} shape="rounded" />}
        </div>
      </div>
    </>
  );
}

export default BookmarkContainer;
