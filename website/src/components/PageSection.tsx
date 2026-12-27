import type { ElementType, ReactNode } from "react";

type PageSectionProps = {
  as?: ElementType;
  id?: string;
  className?: string;
  children: ReactNode;
};

export default function PageSection({
  as = "section",
  id,
  className,
  children,
}: PageSectionProps) {
  const Tag = as;
  const classes = ["pageSection", "stack", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag id={id} className={classes}>
      {children}
    </Tag>
  );
}
