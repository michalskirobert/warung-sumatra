import Image from "next/image";

const naturalDimensions: Record<string, [number, number]> = {
  "padang-songket-border": [1200, 28],
  "rumah-gadang-silhouette": [720, 220],
  "cobek-rempah": [260, 200],
  "sumatra-stamp": [180, 180],
  "ukiran-corner": [88, 88],
};

export function Decoration({ name, className = "", kind = "botanical" }: { name: string; className?: string; kind?: "botanical" | "decorations" }) {
  const hasExplicitHeight = /(?:^|\s)(?:[a-z]+:)*h-/.test(className);
  const hasExplicitPosition = /(?:^|\s)(?:[a-z]+:)*(?:relative|fixed|sticky|static)\b/.test(className);
  const heightClass = hasExplicitHeight ? "" : "h-auto";
  const positionClass = hasExplicitPosition ? "" : "absolute";
  const [width, height] = naturalDimensions[name] ?? [500, 500];
  return <Image aria-hidden="true" alt="" src={`/design/${kind}/${name}.svg`} width={width} height={height} unoptimized className={`pointer-events-none select-none ${positionClass} ${heightClass} ${className}`} />;
}
