import { TextElement } from "./Typography.types";

interface TypographyProps {
  as?: TextElement;
  text: string;
  fontSize?: number;
  color?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export const Typography = ({
  as = "p",
  text,
  fontSize = 16,
  color = "#333333",
  align = "left",
  className,
}: TypographyProps) => {
  const Tag = as;
  const style = {
    fontSize: fontSize + "px",
    color: color,
    textAlign: align,
    lineHeight: "normal",
  };

  return (
    <Tag className={className} style={style}>
      {text}
    </Tag>
  );
};
