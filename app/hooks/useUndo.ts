import { useState, useCallback, useEffect, use } from "react";

import { itemType } from "../types/Items";

interface ListState {
  past: itemType[][];
  present: itemType[];
}

function useHistory(initialState: itemType[]) {
  const [history, setHistory] = useState<ListState>({
    past: [],
    present: initialState,
  });

  const commit = useCallback(
    (newState: itemType[]) => {
      if (JSON.stringify(newState) === JSON.stringify(history.present)) return;

      setHistory((prev) => ({
        past: [...prev.past, prev.present],
        present: newState,
      }));
    },
    [history.present]
  );

  const undo = useCallback(() => {
    if (history.past.length === 0) return;

    const previousState = history.past[history.past.length - 1];
    const newPast = history.past.slice(0, -1);

    setHistory((prev) => ({
      past: newPast,
      present: previousState,
    }));
  }, [history.past]);

  return {
    list: history.present,
    commit,
    undo,
    canUndo: history.past.length > 0,
  };
}

export default useHistory;
