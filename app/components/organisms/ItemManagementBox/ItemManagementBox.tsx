import { Button } from "../../atoms/Button/Button";
import { Typography } from "../../atoms/Typography/Typography";
import { ListItem } from "../../molecules/ListItem/ListItem";
import { itemType } from "@/app/types/Items";

import styles from "./ItemManagementBox.module.css";
import { useState } from "react";
import { AddItemModal } from "../../molecules/AddItemModal/AddItemModal";

interface ItemManagementBoxProps {
  itemList: itemType[];
  canUndo: boolean;
  commit: (newState: itemType[]) => void;
  undo: () => void;
}

export const ItemManagementBox = ({
  itemList,
  canUndo,
  commit,
  undo,
}: ItemManagementBoxProps) => {
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isAddItemModalOpen, setIsAddItemModalOpen] = useState(false);

  const manageSelectedItems = (itemKey: string) => {
    if (selectedItems.includes(itemKey)) {
      setSelectedItems(selectedItems.filter((item) => item !== itemKey));
      setError(null);
    } else {
      setSelectedItems([...selectedItems, itemKey]);
    }
  };

  const deleteSelectedItems = () => {
    if (selectedItems.length > 0) {
      const newList = itemList.filter(
        (item) => !selectedItems.includes(item.key)
      );
      commit(newList);
      setSelectedItems([]);
    } else {
      setError("No items selected to delete");
    }
  };

  const deleteItemOnDoubleClick = (itemKey: string) => {
    const newList = itemList.filter((item) => item.key !== itemKey);
    commit(newList);
    setError(null);
  };

  const manageUndo = () => {
    setError(null);
    canUndo ? undo() : setError("There's no changes to undo");
  };

  const addItemToList = (item: string) => {
    const timestamp = Date.now().toString(36);
    const randomPart = Math.random().toString(36).substring(2, 9);
    commit([...itemList, { string: item, key: `${timestamp}-${randomPart}` }]);
    setError(null);
    setIsAddItemModalOpen(false);
  };

  const toogleAddItemModal = () => {
    setIsAddItemModalOpen(!isAddItemModalOpen);
  };

  return (
    <>
      <AddItemModal
        isOpen={isAddItemModalOpen}
        toogleAddItemModal={toogleAddItemModal}
        addItemToList={addItemToList}
      />
      <div className={`${styles.itemListBox}`}>
        <div className={`${styles.addItemModalContainer}`}>
          <div className={`${styles.itemListBoxHeader}`}>
            <Typography
              as="h1"
              text="This is a technical proof"
              fontSize={40}
            />
            <Typography
              text="Lorem ipsum dolor sit amet consectetur adipiscing, elit mus primis nec inceptos. Lacinia habitasse arcu molestie maecenas cursus quam nunc, hendrerit posuere augue fames dictumst placerat porttitor, dis mi pharetra vestibulum venenatis phasellus."
              fontSize={18}
              align="center"
            />
          </div>
          <ul className={`${styles.itemListBoxDisplay}`}>
            {itemList.length > 0 &&
              itemList.map((item) => (
                <ListItem
                  text={item.string}
                  itemKey={item.key}
                  key={item.key}
                  selected={selectedItems.includes(item.key)}
                  manageSelectedItems={manageSelectedItems}
                  deleteItemOnDoubleClick={deleteItemOnDoubleClick}
                />
              ))}
          </ul>
          <div className={`${styles.itemListButtonSection}`}>
            <div className={`${styles.redoCancelButtonSection}`}>
              <Button
                buttonIcon="undo"
                buttonType="tertiary"
                onClick={manageUndo}
              />
              <Button
                text="DELETE"
                buttonType="secondary"
                onClick={deleteSelectedItems}
              />
            </div>
            <Button text="ADD" onClick={toogleAddItemModal} />
          </div>
          {error && <Typography text={error} fontSize={14} color="red" />}
        </div>
      </div>
    </>
  );
};
