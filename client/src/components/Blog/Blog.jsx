import { Button, IconButton } from "@mui/material";
import Editor from "./Editor";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BookmarkAddIcon from "@mui/icons-material/BookmarkAdd";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import SendIcon from "@mui/icons-material/Send";
import CommentBox from "../Comment/CommentBox";
import Divider from "@mui/material/Divider";
import CommentSection from "../Comment/CommentSection";
import BlogUserInfo from "./BlogUserInfo";
import { useNavigate } from "react-router";

function Blog() {
  const title =
    "The picture of Dorian Gray: A deep dive of the book and my honest review";

  const initialContent = [
    {
      id: "c1000001-0000-4000-8000-000000000001",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "A Beautiful Face, A Corrupted Soul",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000002",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "What would you sacrifice to remain beautiful forever? Would you trade your conscience, your relationships, or even your soul just to escape the passage of time? This unsettling question lies at the heart of Oscar Wilde's The Picture of Dorian Gray, a novel that explores the dangerous relationship between beauty, desire, and morality.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000003",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "First published in 1890, the novel tells the story of a young man whose extraordinary appearance becomes both his greatest privilege and his greatest weakness. Through Dorian's journey, Wilde presents a disturbing picture of what happens when the pursuit of pleasure becomes more important than the consequences of one's actions.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000004",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        { type: "text", text: "The Wish That Changed Everything", styles: {} },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000005",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Dorian Gray's life takes a dramatic turn when he meets Lord Henry Wotton, whose unconventional ideas about youth, beauty, and pleasure begin to influence his thinking. Around the same time, the artist Basil Hallward paints a portrait of Dorian, capturing his remarkable youthful appearance.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000006",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Confronted with the thought that his beauty will eventually fade, Dorian wishes that the portrait would grow old in his place. He wants to preserve his youth indefinitely, even if the painting must bear the consequences of his actions.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000007",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "“How sad it is! I shall grow old, and horrid, and dreadful. But this picture will remain always young.”",
          styles: {
            textColor: "rgb(221, 221, 221)",
            backgroundColor: "rgb(25, 25, 25)",
          },
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000008",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "What makes this wish so fascinating is that Dorian initially sees it as a blessing. He does not fully understand that escaping physical ageing does not mean escaping the consequences of living. His desire for eternal youth becomes the beginning of a much darker transformation.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000009",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "Three Characters, Three Perspectives",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000010",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 3,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "Dorian Gray: The Pursuit of Perfection",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000011",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Dorian is perhaps one of the most intriguing characters in classic literature. His outward appearance remains untouched by time, yet his inner world gradually becomes consumed by selfishness and cruelty. What makes his character compelling is the contrast between the innocent young man we meet at the beginning and the person he eventually becomes.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000012",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 3,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "Lord Henry: The Voice of Temptation",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000013",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Lord Henry is a fascinating character because of his ability to influence others through conversation. His witty remarks and provocative philosophy encourage Dorian to place pleasure above almost everything else. Although he is entertaining, his ideas also reveal how persuasive words can become when someone is searching for a philosophy to live by.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000014",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 3,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "Basil Hallward: The Moral Counterweight",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000015",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Basil represents a different perspective from Lord Henry. As the artist who paints Dorian's portrait, he admires Dorian's beauty but also recognizes the importance of character and morality. His concern for Dorian creates an interesting contrast with Lord Henry's fascination with pleasure and influence.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000016",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "The Portrait as a Reflection of the Soul",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000017",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "The portrait is much more than an important object in the story. It becomes a symbol of Dorian's hidden identity. While the world continues to see a handsome young man, the painting gradually reveals the damage caused by his choices.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000018",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "I find this symbolism particularly powerful because it gives a visible form to something that is usually invisible. Guilt, corruption, and the deterioration of one's conscience are difficult to represent physically, but Wilde turns these abstract ideas into something the reader can see through the changing portrait.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000019",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "A Gothic World of Beauty and Decay",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000020",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Wilde's writing gives the novel an atmosphere that is both elegant and unsettling. His descriptions of beauty, art, luxury, and pleasure create a world that initially feels attractive. Yet beneath this surface lies an increasingly disturbing story about obsession and moral decline.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000021",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "The contrast between the beautiful surroundings and the darker events gives the novel much of its atmosphere. Wilde's language is often witty and philosophical, making the conversations just as interesting as the events themselves.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000022",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [
        {
          type: "text",
          text: "What the Novel Left Me Thinking About",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000023",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "One of the most interesting questions raised by the novel is whether a person can separate their actions from their identity. Dorian attempts to maintain a perfect public image while ignoring the consequences of his behaviour. The portrait, however, makes this separation impossible.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000024",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "It also makes me think about how society often places too much importance on appearance. We admire beauty, youth, and status, sometimes without considering the character of the person behind them. Although the novel belongs to a different era, these questions remain surprisingly relevant.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000025",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [{ type: "text", text: "Should You Read It?", styles: {} }],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000026",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "If you enjoy classic literature, psychological conflicts, philosophical conversations, and stories that explore the darker aspects of human nature, The Picture of Dorian Gray is certainly worth considering.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000027",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "It may not be the fastest-paced novel, and some of its philosophical conversations require patience. However, its ideas, characters, and haunting central symbol make it a memorable reading experience.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000028",
      type: "heading",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
        level: 2,
        isToggleable: false,
      },
      content: [{ type: "text", text: "The Final Word", styles: {} }],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000029",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "The Picture of Dorian Gray is ultimately a story about the cost of pursuing perfection without considering what we might lose along the way. Through Dorian's life, Oscar Wilde reminds us that appearances can be deceiving and that the consequences of our choices cannot always be hidden.",
          styles: {},
        },
      ],
      children: [],
    },
    {
      id: "c1000001-0000-4000-8000-000000000030",
      type: "paragraph",
      props: {
        backgroundColor: "default",
        textColor: "default",
        textAlignment: "left",
      },
      content: [
        {
          type: "text",
          text: "Long after finishing the novel, its central question remains: if the world could never see our mistakes, would that make us any less responsible for them?",
          styles: { italic: true },
        },
      ],
      children: [],
    },
  ];

  const user = {
    name: "Shivam Mahto",
    date: "Dec 05, 2026",
  };

  const navigate = useNavigate();

  const handleBack = () => {
    // If the user opened this blog directly in a new tab (no history), fall back to /browse
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/browse");
    }
  };

  return (
    <>
      <div className="w-full h-[92vh] flex items-start justify-center overflow-y-scroll scrollbar-thin">
        <div className="w-[80vw] min-h-[50vh] h-max flex flex-col gap-8 p-4">
          {/* Back Button */}
          <div>
            <Button
              startIcon={<ArrowBackIcon fontSize="small" />}
              onClick={handleBack}
              sx={{
                textTransform: "none",
                color: "#57534e",
                paddingLeft: 0,
                "&:hover": {
                  backgroundColor: "transparent",
                  color: "#111827",
                },
              }}
            >
              Back
            </Button>
          </div>

          <h1 className="text-6xl font-bold">{title}</h1>

          <BlogUserInfo user={user} />

          <Divider />

          <div className="w-full min-h-[50vh] p-1">
            <Editor initialContent={initialContent} editable={false} />
          </div>

          <Divider />

          <div className="w-full flex items-center justify-between">
            <div className="flex items-center justify-center">
              <IconButton color="error">
                <FavoriteIcon fontSize="large" />
              </IconButton>
              <p>2</p>
            </div>

            <div className="flex items-center justify-center">
              <IconButton color="error">
                <BookmarkAddIcon fontSize="large" />
              </IconButton>
              <IconButton color="success">
                <SendIcon fontSize="large" />
              </IconButton>
            </div>
          </div>

          <CommentBox />

          <Divider />

          <CommentSection />
        </div>
      </div>
    </>
  );
}

export default Blog;
