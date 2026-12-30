"use client";

import { useRef, useState, type ClipboardEvent, type ReactNode } from "react";
import { Check, Copy, Share2 } from "lucide-react";

import { Button } from "@hirakada/ui";

interface BlogArticleActionsProps {
  articleUrl: string;
  title: string;
  children: ReactNode;
}

export default function BlogArticleActions({
  articleUrl,
  title,
  children,
}: BlogArticleActionsProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState(false);

  async function copyArticleLink() {
    try {
      await navigator.clipboard.writeText(`Buka di: ${articleUrl}`);
      setCopied(true);
      setStatus("Tautan artikel berhasil disalin.");
    } catch {
      setCopied(false);
      setStatus("Tautan tidak dapat disalin. Silakan salin dari alamat artikel.");
    }
  }

  async function shareArticle() {
    const shareData = {
      title,
      text: `Buka di: ${articleUrl}`,
      url: articleUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setStatus("Artikel siap dibagikan.");
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
        setStatus("Artikel tidak dapat dibagikan dari browser ini.");
      }
      return;
    }

    await copyArticleLink();
  }

  function addCopyAttribution(event: ClipboardEvent<HTMLDivElement>) {
    const selection = window.getSelection();
    const content = contentRef.current;

    if (
      !selection ||
      selection.isCollapsed ||
      !content ||
      !content.contains(selection.anchorNode) ||
      !content.contains(selection.focusNode)
    ) {
      return;
    }

    const selectedText = selection.toString().trim();
    if (!selectedText) {
      return;
    }

    event.preventDefault();
    event.clipboardData.setData(
      "text/plain",
      `${selectedText}\n\nBuka di: ${articleUrl}`,
    );
    setStatus("Teks disalin beserta referensi Hirakada.");
  }

  return (
    <div onCopy={addCopyAttribution}>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <p className="mr-auto min-w-0 text-xs text-(--text-muted)">
          Buka di:{" "}
          <a
            href={articleUrl}
            className="break-all underline decoration-(--color-border-strong) underline-offset-4 hover:text-(--text-high-emphasis)"
          >
            {articleUrl.replace(/^https?:\/\//, "")}
          </a>
        </p>
        <Button
          type="button"
          onClick={copyArticleLink}
          startIcon={
            copied ? (
              <Check aria-hidden="true" size={16} />
            ) : (
              <Copy aria-hidden="true" size={16} />
            )
          }
        >
          Salin tautan
        </Button>
        <Button
          type="button"
          onClick={shareArticle}
          startIcon={<Share2 aria-hidden="true" size={16} />}
        >
          Bagikan
        </Button>
        <span className="sr-only" aria-live="polite">
          {status}
        </span>
      </div>
      <div ref={contentRef}>{children}</div>
    </div>
  );
}
