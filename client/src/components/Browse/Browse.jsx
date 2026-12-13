import { Divider, CircularProgress } from "@mui/material";
import BlogCard from "../Blog/BlogCard";
import { useState, useEffect, useRef } from "react";

// const ALL_BLOGS = [];

function Browse() {
  const ALL_BLOGS = [];

  for (var i = 0; i < 20; i++) {
    const blog = {
      id: i + 1,
      title: `Book Reflection #${i + 1}: Thoughts on Chapter ${i + 1}`,
      previewText:
        "Exploring character arcs, pacing, and memorable passages from this week's reading session.",
      category: i % 2 === 0 ? "following" : "latest",
      user: {
        name: i % 2 === 0 ? "Shivam Mahto" : "Aanya Sharma",
        date: "Dec 13, 2026",
      },
    };
    ALL_BLOGS.push(blog);
  }

  const tabs = [
    { id: 0, name: "Following" },
    { id: 1, name: "Latest" },
  ];

  const [activeTab, setActiveTab] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5); // Start by showing 1 blogs
  const [isLoading, setIsLoading] = useState(false);

  const bottomDivRef = useRef(null);
  const observedContainerRef = useRef(null);

  // Slice only the amount currently loaded on screen
  const visibleBlogs = ALL_BLOGS.slice(0, visibleCount);
  const hasMore = visibleCount < ALL_BLOGS.length;

  // Switch tabs and reset back to showing the first 5 items
  const changeTab = (id) => {
    setActiveTab(id);
    setVisibleCount(5);
  };

  const handleIntersection = (entries) => {
    if (entries[0].isIntersecting && hasMore && !isLoading) {
      setIsLoading(true);

      // Tiny timeout just so you can see the loading spinner work
      fetchBlogs();
    }
  };

  const fetchBlogs = () => {
    setTimeout(() => {
      setVisibleCount((prev) => prev + 5);
      setIsLoading(false);
    }, 2000);
  };

  // Watch the bottom div; when it enters view, reveal 5 more blogs
  useEffect(() => {
    const bottomDiv = bottomDivRef.current;

    const observer = new IntersectionObserver(handleIntersection, {
      root: observedContainerRef.current,
    });

    observer.observe(bottomDiv);

    return () => observer.disconnect();
  }, [hasMore, isLoading]);

  return (
    <div
      ref={observedContainerRef}
      className="w-full h-[92vh] flex items-start justify-center overflow-y-scroll scrollbar-thin"
    >
      <div className="w-[80vw] flex flex-col p-4">
        {/* Top Tabs */}
        <div
          id="topSection"
          className="w-full flex gap-4 items-center justify-center"
        >
          {tabs.map((tab) => (
            <div
              key={tab.id}
              className={`${
                tab.id === activeTab ? "border-b-2 font-medium" : "border-none"
              } p-2 cursor-pointer`}
              onClick={() => changeTab(tab.id)}
            >
              {tab.name}
            </div>
          ))}
        </div>

        <Divider />

        {/* Blogs List */}
        <div
          id="blogs-container"
          className="flex flex-col items-center gap-4 pt-8 pb-4"
        >
          {visibleBlogs.map((blog) => (
            <BlogCard
              key={blog.id}
              title={blog.title}
              previewText={blog.previewText}
              user={blog.user}
            />
          ))}
        </div>

        {/* Bottom Trigger for Infinite Scroll */}
        <div
          ref={bottomDivRef}
          className="w-full py-6 flex items-center justify-center"
        >
          {isLoading && (
            <CircularProgress size={24} sx={{ color: "#111827" }} />
          )}
          {!hasMore && (
            <p className="text-sm text-gray-400">You've reached the end.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Browse;
