import "@blocknote/core/fonts/inter.css";
import {
  BlockNoteView,
  darkDefaultTheme,
  lightDefaultTheme,
} from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import "@blocknote/mantine/style.css";
import { useEffect, useState } from "react";

function Editor() {
  const intialText = {
    id: "8a8ff0a2-ab1c-4d02-b80b-409c12acdb7d",
    type: "heading",
    props: {
      backgroundColor: "default",
      textColor: "green",
      textAlignment: "left",
      level: 1,
      isToggleable: false,
    },
    content: [
      {
        type: "text",
        text: "Hello world",
        styles: {},
      },
    ],
    children: [],
  };

  // const editor = useCreateBlockNote({
  //   initialContent: [intialText],
  // });

  const editor = useCreateBlockNote();

  const [blocks, setBlocks] = useState();

  useEffect(() => setBlocks(editor.document), []);

  return (
    <BlockNoteView
      editor={editor}
      theme={lightDefaultTheme}
      onChange={() => {
        console.log(JSON.stringify(editor.document, null, 2));
        setBlocks(editor.document);
      }}
    />
  );
}

export default Editor;
