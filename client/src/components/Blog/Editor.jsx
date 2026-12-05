import "@blocknote/core/fonts/inter.css";
import {
  BlockNoteView,
  darkDefaultTheme,
  lightDefaultTheme,
} from "@blocknote/mantine";
import { useCreateBlockNote } from "@blocknote/react";
import "@blocknote/mantine/style.css";
import { useEffect, useState } from "react";

function Editor({ initialContent, editable = true }) {
  const editor = useCreateBlockNote({
    initialContent: initialContent,
  });

  const [blocks, setBlocks] = useState();

  useEffect(() => setBlocks(editor.document), []);

  return (
    <BlockNoteView
      editor={editor}
      theme={lightDefaultTheme}
      editable={editable}
      onChange={() => {
        console.log(JSON.stringify(editor.document, null, 2));
        setBlocks(editor.document);
      }}
    />
  );
}

export default Editor;
