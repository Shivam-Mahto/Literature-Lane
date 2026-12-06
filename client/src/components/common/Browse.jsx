import { Divider, Pagination } from "@mui/material";
import { useState } from "react";
import BlogCard from "../Blog/BlogCard";

function Browse() {
  const [activeTab, setActiveTab] = useState(1);

  const tabs = [
    { id: 1, name: "Following" },
    { id: 2, name: "Latest" },
  ];

  const changeTab = (id) => {
    setActiveTab(id);
  };

  const blogs = [
    {
      id: 1,
      title: "How I design APIs As Senior Developer for better results",
      previewText:
        "The Decision I make before writing a single line of API code",
      user: {
        name: "Shivam Mahto",
        date: "Dec 05, 2026",
      },
    },
    {
      id: 2,
      title: "Why You Should Avoid Over-Engineering in Early-Stage Startups",
      previewText:
        "Build for the problem you have today, not the scale you might have in five years. Here is how to keep it simple.",
      user: {
        name: "Aanya Sharma",
        date: "Dec 04, 2026",
      },
    },
    {
      id: 3,
      title:
        "Understanding Database Indexing: From Slow Queries to Milliseconds",
      previewText:
        "A deep dive into B-Trees, index types, and how to dramatically speed up your PostgreSQL and MySQL queries.",
      user: {
        name: "Rohan Das",
        date: "Dec 03, 2026",
      },
    },
    {
      id: 4,
      title: "The Subtle Art of Writing Code Reviews That Don't Insult People",
      previewText:
        "How to give constructive, empathetic feedback that actually improves code quality and team morale.",
      user: {
        name: "Priya Patel",
        date: "Nov 30, 2026",
      },
    },
    {
      id: 5,
      title: "Transitioning to React Server Components: A Practical Guide",
      previewText:
        "What I learned migrating a large-scale enterprise application from client-side React to Next.js Server Components.",
      user: {
        name: "Kabir Mehta",
        date: "Nov 28, 2026",
      },
    },
    {
      id: 6,
      title: "Mastering the Git Rebase: No More Merge Commits",
      previewText:
        "Stop fear-clicking your way through merge conflicts. Learn how to keep a clean, linear project history with rebase.",
      user: {
        name: "Tenzin Wangdu",
        date: "Nov 25, 2026",
      },
    },
    {
      id: 7,
      title: "How to Build a Custom CLI Tool in Node.js",
      previewText:
        "Automate your daily development workflows by building and publishing your own interactive command-line interface.",
      user: {
        name: "Vikram Malhotra",
        date: "Nov 22, 2026",
      },
    },
    {
      id: 8,
      title:
        "My 2026 Developer Setup: Tools and Hardware That Actually Save Time",
      previewText:
        "An honest look at the monitor configurations, terminal setups, IDE extensions, and automation tools I use daily.",
      user: {
        name: "Sneha Reddy",
        date: "Nov 19, 2026",
      },
    },
    {
      id: 9,
      title: "System Design 101: Building for 10 Million Concurrent Users",
      previewText:
        "A high-level blueprint covering load balancers, caching layers, CDN integration, and horizontal scaling strategies.",
      user: {
        name: "Amit Deshmukh",
        date: "Nov 15, 2026",
      },
    },
    {
      id: 10,
      title: "Why Good Developers Write Bad Code: The Tech Debt Dilemma",
      previewText:
        "Sometimes shipping today is more important than perfect architecture. Here is how to balance velocity with code health.",
      user: {
        name: "Nisha Rao",
        date: "Nov 12, 2026",
      },
    },
  ];

  return (
    <>
      <div className="w-full h-[92vh] flex items-start justify-center overflow-y-scroll scrollbar-thin">
        <div className="w-[80vw] min-h-[50vh] h-max flex flex-col p-4">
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

          <div
            id="blogs-container"
            className="min-h-[50vh] flex flex-col items-center justify-between gap-4 pt-8 pb-8"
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

          <Divider />

          <div className="flex items-center justify-center p-2">
            <Pagination count={10} shape="rounded" />
          </div>
        </div>
      </div>
    </>
  );
}

export default Browse;
