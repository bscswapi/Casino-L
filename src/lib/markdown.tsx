import type { ReactNode } from "react";
import { safeUrl } from "./utils";

/*
 * Мини-markdown для текстов из админки. Без HTML — только React-узлы.
 *  ## Заголовок   ### Подзаголовок   - список   > цитата
 *  **жирный**   [текст](https://ссылка)
 */

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(
        <strong key={`${keyBase}-${i++}`} className="font-medium text-marble">
          {m[1]}
        </strong>,
      );
    } else {
      const href = safeUrl(m[3]);
      const external = href.startsWith("http");
      out.push(
        href ? (
          <a
            key={`${keyBase}-${i++}`}
            href={href}
            className="text-ember underline decoration-aurum/40 underline-offset-4 transition-colors hover:decoration-ember"
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {m[2]}
          </a>
        ) : (
          m[2]
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

export function Markdown({ source, className = "" }: { source: string; className?: string }) {
  const blocks = source.replace(/\r\n/g, "\n").split(/\n{2,}/);
  const nodes: ReactNode[] = [];

  blocks.forEach((block, bi) => {
    const lines = block.split("\n").filter((l) => l.trim() !== "");
    let para: string[] = [];
    let list: string[] = [];

    const flushPara = () => {
      if (!para.length) return;
      nodes.push(
        <p key={`p${bi}-${nodes.length}`} className="leading-[1.8] text-ash">
          {inline(para.join(" "), `p${bi}-${nodes.length}`)}
        </p>,
      );
      para = [];
    };
    const flushList = () => {
      if (!list.length) return;
      nodes.push(
        <ul key={`ul${bi}-${nodes.length}`} className="space-y-2.5">
          {list.map((item, li) => (
            <li key={li} className="flex gap-3 leading-relaxed text-ash">
              <span aria-hidden className="mt-[0.7em] h-1 w-1 shrink-0 rotate-45 bg-aurum" />
              <span>{inline(item, `li${bi}-${li}`)}</span>
            </li>
          ))}
        </ul>,
      );
      list = [];
    };

    for (const raw of lines) {
      const line = raw.trim();
      if (line.startsWith("### ")) {
        flushPara();
        flushList();
        nodes.push(
          <h3 key={`h3${bi}-${nodes.length}`} className="pt-2 font-display text-xl tracking-[0.03em] text-marble">
            {inline(line.slice(4), `h3${bi}`)}
          </h3>,
        );
      } else if (line.startsWith("## ")) {
        flushPara();
        flushList();
        nodes.push(
          <h2
            key={`h2${bi}-${nodes.length}`}
            className="inscription pt-6 text-[1.35rem] text-marble md:text-[1.6rem]"
          >
            {inline(line.slice(3), `h2${bi}`)}
          </h2>,
        );
      } else if (/^[-*] /.test(line)) {
        flushPara();
        list.push(line.slice(2));
      } else if (line.startsWith("> ")) {
        flushPara();
        flushList();
        nodes.push(
          <blockquote
            key={`q${bi}-${nodes.length}`}
            className="border-l border-aurum/60 bg-umber/40 py-4 pr-4 pl-6 font-display text-lg leading-relaxed tracking-[0.02em] text-marble/90"
          >
            {inline(line.slice(2), `q${bi}`)}
          </blockquote>,
        );
      } else {
        flushList();
        para.push(line);
      }
    }
    flushPara();
    flushList();
  });

  return <div className={`space-y-5 text-[1.02rem] ${className}`}>{nodes}</div>;
}
