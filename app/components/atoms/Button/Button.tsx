import Image, { StaticImageData } from "next/image";

import {
  ButtonIcons,
  ButtonTypes,
} from "@/app/components/atoms/Button/Button.types";
import UndoIcon from "../../../assets/icons/UndoIcon.png";

import styles from "./Button.module.css";

const buttonClasses: Record<ButtonTypes, string> = {
  primary: styles.primaryButton,
  secondary: styles.secondaryButton,
  tertiary: styles.tertiaryButton,
};

const buttonIcons: Record<ButtonIcons, StaticImageData> = {
  undo: UndoIcon,
};

interface ButtonProps {
  text?: string;
  buttonType?: ButtonTypes;
  buttonIcon?: ButtonIcons;
  onClick?: () => void;
}

export const Button = ({
  text,
  buttonType = "primary",
  buttonIcon,
  onClick: onClick,
}: ButtonProps) => {
  const buttonClass = buttonClasses[buttonType];
  const IconComponent = buttonIcon ? buttonIcons[buttonIcon] : null;

  return (
    <button className={`${styles.baseButton} ${buttonClass}`} onClick={onClick}>
      {IconComponent && (
        <Image src={IconComponent} alt="undo" width={20} height={20} />
      )}
      {text}
    </button>
  );
};
