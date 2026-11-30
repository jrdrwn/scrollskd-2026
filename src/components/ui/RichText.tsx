"use client";

import React from "react";
import { texToUnicode } from "@/lib/tex";

/**
 * Renders inline markdown: **bold**, *italic*, `code`
 */
function renderInline(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(
        <strong key={key++} className="font-bold text-[var(--text)]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith("*") && token.endsWith("*")) {
      parts.push(
        <em key={key++} className="italic text-[var(--text)]">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith("`") && token.endsWith("`")) {
      parts.push(
        <code
          key={key++}
          className="px-1.5 py-0.5 rounded-md bg-[var(--bg-subtle)] border border-[var(--border)] font-mono text-[0.88em] text-[var(--accent)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

interface RichTextProps {
  content: string;
  className?: string;
}

/**
 * Lightweight, crisp Markdown/rich-text renderer for learning articles,
 * question stimuli, and structured explanations.
 */
export function RichText({ content, className = "" }: RichTextProps) {
  // Jaring pengaman: pastikan tidak ada sisa "$" atau perintah TeX mentah yang lolos ke UI
  const safeContent = texToUnicode(content);
  const lines = safeContent.replace(/\r\n/g, "\n").split("\n");
  const blocks: React.ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const rawLine = lines[i] ?? "";
    const trimmed = rawLine.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Headings ### or ##
    if (trimmed.startsWith("### ") || trimmed.startsWith("## ")) {
      const text = trimmed.replace(/^#{2,4}\s+/, "");
      blocks.push(
        <h3
          key={blockKey++}
          className="text-[1.02em] font-bold text-[var(--text)] pt-2 pb-0.5 tracking-tight"
        >
          {renderInline(text)}
        </h3>
      );
      i++;
      continue;
    }

    // Blockquote >
    if (trimmed.startsWith("> ")) {
      const quoteLines: string[] = [];
      while (i < lines.length && (lines[i] ?? "").trim().startsWith("> ")) {
        quoteLines.push((lines[i] ?? "").trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        <blockquote
          key={blockKey++}
          className="pl-3.5 py-2 pr-3 rounded-r-xl border-l-2 border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)] italic"
        >
          {renderInline(quoteLines.join(" "))}
        </blockquote>
      );
      continue;
    }

    // Bullet list (- , * , • )
    if (/^([-*•])\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length && /^([-*•])\s+/.test((lines[i] ?? "").trim())) {
        items.push((lines[i] ?? "").trim().replace(/^([-*•])\s+/, ""));
        i++;
      }
      blocks.push(
        <ul key={blockKey++} className="space-y-1.5 pl-1">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="mt-[0.55em] w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="flex-1">{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list (1. , 2. , (1) )
    if (/^(\d+[.)]|\(\d+\))\s+/.test(trimmed)) {
      const items: { marker: string; body: string }[] = [];
      while (i < lines.length && /^(\d+[.)]|\(\d+\))\s+/.test((lines[i] ?? "").trim())) {
        const m = (lines[i] ?? "").trim().match(/^(\d+[.)]|\(\d+\))\s+(.*)$/);
        if (m) {
          items.push({ marker: m[1]!, body: m[2]! });
        }
        i++;
      }
      blocks.push(
        <ol key={blockKey++} className="space-y-1.5 pl-0.5">
          {items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono text-[0.88em] font-bold text-[var(--accent)] shrink-0 min-w-[1.5rem]">
                {item.marker}
              </span>
              <span className="flex-1">{renderInline(item.body)}</span>
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph (merge consecutive plain lines)
    const paraLines: string[] = [trimmed];
    i++;
    while (
      i < lines.length &&
      (lines[i] ?? "").trim() !== "" &&
      !/^(#{2,4}\s+|>\s+|[-*•]\s+|\d+[.)]\s+|\(\d+\)\s+)/.test((lines[i] ?? "").trim())
    ) {
      paraLines.push((lines[i] ?? "").trim());
      i++;
    }

    blocks.push(
      <p key={blockKey++} className="leading-[1.68]">
        {renderInline(paraLines.join(" "))}
      </p>
    );
  }

  return <div className={`space-y-3 ${className}`}>{blocks}</div>;
}
