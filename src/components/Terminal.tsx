"use client";

import { useEffect, useRef, useState } from "react";

type TerminalProps = {
  title: string;
  command: string;
  lines: string[];
  command2?: string;
  output2?: string;
};

function PromptPrefix() {
  return (
    <>
      <span className="text-primary-soft">gabriel@dev</span>
      <span className="text-on-surface-variant">:</span>
      <span className="text-secondary-soft">~</span>
      <span className="text-on-surface-variant">$</span>{" "}
    </>
  );
}

function Cursor() {
  return <span className="terminal-cursor" aria-hidden />;
}

export function Terminal({ title, command, lines, command2, output2 }: TerminalProps) {
  const [cmd1, setCmd1] = useState("");
  const [shownLines, setShownLines] = useState(0);
  const [cmd2, setCmd2] = useState("");
  const [shownOut2, setShownOut2] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentKey = [command, ...lines, command2, output2].join("|");
  const cmd2Target = command2 ?? "";

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const timeouts: ReturnType<typeof setTimeout>[] = [];
    const schedule = (fn: () => void, ms: number) => {
      timeouts.push(setTimeout(fn, ms));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      schedule(() => {
        setCmd1(command);
        setShownLines(lines.length);
        setCmd2(cmd2Target);
        setShownOut2(Boolean(output2));
      }, 0);
      return () => timeouts.forEach(clearTimeout);
    }

    const run = () => {
      command.split("").forEach((_, i) => {
        schedule(() => setCmd1(command.slice(0, i + 1)), 40 * (i + 1));
      });
      const lineStart = 40 * command.length + 200;
      lines.forEach((_, i) => {
        schedule(() => setShownLines(i + 1), lineStart + 220 * (i + 1));
      });
      const c2Start = lineStart + 220 * lines.length + 350;
      cmd2Target.split("").forEach((_, i) => {
        schedule(() => setCmd2(cmd2Target.slice(0, i + 1)), c2Start + 40 * (i + 1));
      });
      if (output2) {
        schedule(() => setShownOut2(true), c2Start + 40 * cmd2Target.length + 250);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(node);

    return () => {
      observer.disconnect();
      timeouts.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentKey]);

  const typingCmd1 = cmd1.length < command.length;
  const typingCmd2 = command2 != null && cmd2.length < cmd2Target.length;
  const done =
    cmd1 === command &&
    shownLines === lines.length &&
    cmd2 === cmd2Target &&
    (output2 ? shownOut2 : true);

  return (
    <div
      ref={containerRef}
      className="glass-strong w-full max-w-xl overflow-hidden rounded-xl shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-on-surface-variant">
          {title}
        </span>
      </div>

      <div className="space-y-1.5 px-5 py-4 font-mono text-sm">
        <p className="text-primary">
          <PromptPrefix />
          {cmd1}
          {typingCmd1 && <Cursor />}
        </p>

        {lines.slice(0, shownLines).map((line, index) => (
          <p
            key={index}
            className={line.startsWith("●") ? "text-secondary-soft" : "text-on-surface-variant"}
          >
            {line}
          </p>
        ))}

        {command2 && cmd2.length > 0 && (
          <p className="pt-2 text-primary">
            <PromptPrefix />
            {cmd2}
            {typingCmd2 && <Cursor />}
          </p>
        )}

        {shownOut2 && output2 && (
          <p className="text-primary-soft">{output2}</p>
        )}

        {done && (
          <p className="pt-1 text-primary">
            <PromptPrefix />
            <Cursor />
          </p>
        )}
      </div>
    </div>
  );
}
