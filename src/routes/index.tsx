import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import guideHtml from "@/content/guide.html?raw";
import "@/content/guide.css";
import bannerAsset from "@/assets/banner-2.jpg.asset.json";
const bannerUrl = bannerAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "學校工程預算書圖審查指引 — AI 提示詞＋公會複審＋函報備查" },
      { name: "description", content: "南投縣國中小工程承辦人用：AI 初判、公會複審、函報縣府備查，照 6 步做就好。" },
      { property: "og:title", content: "學校工程預算書圖審查指引" },
      { property: "og:description", content: "AI 初判 → 公會複審蓋章 → 紙本公文報縣府備查 → 備查後才招標。" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>("[data-copy]");
      if (!b) return;
      const t = document.getElementById(b.getAttribute("data-copy") || "") as HTMLTextAreaElement | null;
      if (!t) return;
      const msg = (b.parentElement?.querySelector(".msg") as HTMLElement) || (b.nextElementSibling as HTMLElement);
      const done = () => { if (msg) msg.textContent = "✓ 已複製。"; };
      const fallback = () => { t.select(); document.execCommand("copy"); done(); };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(t.value).then(done, fallback);
      else fallback();
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, []);
  return (
    <div className="guide" ref={ref}>
      <div className="wrap" style={{ paddingBottom: 0 }}>
        <img className="banner" src={bannerUrl} alt="南投縣政府教育處 學校工程預算書圖審查指引：智慧提示詞＋公會複審＋函報備查" />
      </div>
      <div dangerouslySetInnerHTML={{ __html: guideHtml }} />
    </div>
  );
}
