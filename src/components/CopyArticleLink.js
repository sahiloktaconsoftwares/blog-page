
"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyArticleLink({ slug }) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    const url = `https://oktacon.com/blog/${slug}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Unable to copy article link:", error);
    }
  };

  return (
    <button
      type="button"
      onClick={copyLink}
      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-[#14283d] transition hover:border-[#3197ce] hover:text-[#3197ce]"
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      {copied ? "Copied!" : "Copy Link"}
    </button>
  );
}
