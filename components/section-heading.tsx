import { Reveal } from "@/components/anim";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "center" | "left";
  id?: string;
}

export function SectionHeading({ eyebrow, title, body, align = "center", id }: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={cn("max-w-2xl", centered ? "mx-auto text-center" : "text-left")}>
      <span className="caption-1 text-primary">{eyebrow}</span>
      <h2 id={id} className="heading-4 mt-3 text-text sm:heading-3">
        {title}
      </h2>
      {body ? <p className="body-3 mt-4 text-text-secondary">{body}</p> : null}
    </Reveal>
  );
}
