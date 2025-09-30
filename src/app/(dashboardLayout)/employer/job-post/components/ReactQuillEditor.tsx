"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { Label } from "@/components/ui/label";

// Dynamically import ReactQuill to avoid SSR issues
const ReactQuill = dynamic(() => import("react-quill"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] bg-gray-100 animate-pulse rounded-md flex items-center justify-center">
      <span className="text-gray-500">Loading editor...</span>
    </div>
  ),
});

// Import Quill styles
import "react-quill/dist/quill.snow.css";

interface ReactQuillEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  label?: string;
}

export default function ReactQuillEditor({
  value,
  onChange,
  placeholder = "Write your content here...",
  error,
  label,
}: ReactQuillEditorProps) {
  // Quill modules configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      ["link"],
      ["clean"],
    ],
  };

  // Quill formats
  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "indent",
    "link",
  ];

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}

      <div className="quill-wrapper">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          modules={modules}
          formats={formats}
          style={{
            height: "200px",
            backgroundColor: "white",
            width: "100%",
          }}
          className="react-quill-editor"
        />
      </div>

      {/* Character count */}
      <p className="text-sm text-gray-500">
        {value.replace(/<[^>]*>/g, "").length} / 5000 characters
      </p>

      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
