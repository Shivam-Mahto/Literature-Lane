import Comment from "./Comment";

function CommentSection() {
  const comments = [
    {
      id: 1,
      name: "Jason Lawrence",
      date: "Dec 01, 2026",
      content: "Hi, Loved the blog. \nIt was nicely structured.",
    },
    {
      id: 2,
      name: "Emily Watson",
      date: "Dec 03, 2026",
      content:
        "Really enjoyed reading this review! Your explanation of Dorian Gray's character was fascinating.",
    },
    {
      id: 3,
      name: "Oliver Smith",
      date: "Dec 04, 2026",
      content:
        "A beautifully written review. This definitely makes me want to pick up the book and give it a read!",
    },
  ];

  return (
    <>
      <div className="flex flex-col gap-2">
        {comments.map((comment) => {
          return (
            <Comment
              key={comment.id}
              name={comment.name}
              date={comment.date}
              content={comment.content}
            />
          );
        })}
      </div>
    </>
  );
}

export default CommentSection;
