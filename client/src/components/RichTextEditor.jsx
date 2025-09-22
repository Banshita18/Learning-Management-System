import React, { useEffect } from "react";
import { useQuill } from "react-quilljs";
import "quill/dist/quill.snow.css"; // Quill Snow Theme CSS

const RichTextEditor = ({ value, onChange }) => {
  const { quill, quillRef } = useQuill();

  // 1. Attach listener once when Quill is available
  useEffect(() => {
    if (!quill) return;

    const handleChange = () => {
      const html = quill.root.innerHTML;
      onChange(html);
    };

    quill.on("text-change", handleChange);

    return () => {
      quill.off("text-change", handleChange);
    };
  }, [quill, onChange]);

  // 2. Sync external value to the editor (e.g., when resetting or loading data)
  useEffect(() => {
    if (quill && value !== quill.root.innerHTML) {
      quill.root.innerHTML = value || "";
    }
  }, [value, quill]);

  return (
    <div className="w-full h-[150px]">
      <div ref={quillRef} className="h-full overflow-hidden" />
    </div>
  );
};

export default RichTextEditor;
