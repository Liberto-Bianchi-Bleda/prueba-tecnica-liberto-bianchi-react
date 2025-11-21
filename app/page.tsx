"use client";

import { ItemManagementBox } from "./components/organisms/ItemManagementBox/ItemManagementBox";
import useUndo from "./hooks/useUndo";

import styles from "./page.module.css";

export default function Home() {
  const { list, commit, undo, canUndo } = useUndo([]);

  return (
    <main>
      <div className={`${styles.ItemManagementContainer}`}>
        <ItemManagementBox
          itemList={list}
          commit={commit}
          canUndo={canUndo}
          undo={undo}
        />
      </div>
    </main>
  );
}
