"use client";

import * as React from "react";
import TurndownService from "turndown";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const turndownService = new TurndownService();

export function RichTextEditor({
  value,
  onChange
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const { notify } = useToast();
  const editorRef = React.useRef<HTMLDivElement | null>(null);

  React.useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  function handleInput() {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  }

  function handleCommand(command: string, value?: string) {
    document.execCommand(command, false, value);
    handleInput();
  }

  function downloadFile(contents: string, filename: string) {
    const blob = new Blob([contents], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportMarkdown() {
    const markdown = turndownService.turndown(value || "");
    downloadFile(markdown, "serpwriter-article.md");
    notify({ title: "Markdown exported" });
  }

  function exportHtml() {
    downloadFile(value || "", "serpwriter-article.html");
    notify({ title: "HTML exported" });
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" variant="outline" onClick={() => handleCommand("bold")}>B</Button>
        <Button size="sm" variant="outline" onClick={() => handleCommand("italic")}>
          I
        </Button>
        <Button size="sm" variant="outline" onClick={() => handleCommand("insertUnorderedList")}>
          • List
        </Button>
        <Button size="sm" variant="outline" onClick={() => handleCommand("formatBlock", "h2")}>
          H2
        </Button>
        <div className="ml-auto flex gap-2">
          <Button size="sm" variant="ghost" onClick={exportMarkdown}>
            Export Markdown
          </Button>
          <Button size="sm" variant="ghost" onClick={exportHtml}>
            Export HTML
          </Button>
        </div>
      </div>
      <div
        ref={editorRef}
        className="min-h-[320px] w-full rounded-xl border border-border bg-background p-4 text-sm leading-6 focus:outline-none"
        contentEditable
        onInput={handleInput}
        suppressContentEditableWarning
      />
    </div>
  );
}
