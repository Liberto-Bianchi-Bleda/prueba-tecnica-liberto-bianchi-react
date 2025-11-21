import { Typography } from "../../atoms/Typography/Typography";

import styles from "./ListItem.module.css";

interface ListItemProps {
  text: string;
  itemKey: string;
  selected: boolean;
  manageSelectedItems: (item: string) => void;
  deleteItemOnDoubleClick: (itemKey: string) => void;
}

export const ListItem = ({
  text,
  itemKey,
  selected,
  manageSelectedItems,
  deleteItemOnDoubleClick,
}: ListItemProps) => {
  return (
    <li
      className={`${
        selected ? styles.itemListItemSelected : styles.itemListItem
      }`}
      onClick={() => manageSelectedItems(itemKey)}
      onDoubleClick={() => deleteItemOnDoubleClick(itemKey)}
    >
      <Typography text={text} color={selected ? "#ffffff" : "#333333"} />
    </li>
  );
};
