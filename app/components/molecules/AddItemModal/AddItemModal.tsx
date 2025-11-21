import { useState } from "react";

import { Typography } from "../../atoms/Typography/Typography";
import { Button } from "../../atoms/Button/Button";

import styles from "./AddItemModal.module.css";

interface AddItemModalProps {
  isOpen: boolean;
  toogleAddItemModal: () => void;
  addItemToList: (item: string) => void;
}

export const AddItemModal = ({
  isOpen,
  toogleAddItemModal,
  addItemToList,
}: AddItemModalProps) => {
  const [inputValue, setInputValue] = useState<string>("");

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;
    setInputValue(newValue);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addItemToList(inputValue);
    setInputValue("");
  };

  const handleCancel = () => {
    toogleAddItemModal();
    setInputValue("");
  };

  return (
    <dialog open={isOpen} className={`${styles.addItemModal}`}>
      <div className={`${styles.addItemModalBox}`}>
        <div className={`${styles.addItemModalContainer}`}>
          <Typography text="Add item to list" fontSize={18} as="h2" />
          <form onSubmit={handleSubmit} className={`${styles.addItemForm}`}>
            <input
              className={`${styles.textInput}`}
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Type the text here..."
              required
              autoFocus
            />
            <div className={`${styles.addItemButtonContainer}`}>
              <Button text="ADD" />
              <Button
                text="CANCEL"
                buttonType="secondary"
                onClick={handleCancel}
              />
            </div>
          </form>
        </div>
      </div>
    </dialog>
  );
};
