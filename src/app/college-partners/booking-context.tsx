"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SessionDuration, SessionMode } from "./data";

type BookingSelection = {
  mode: SessionMode | "";
  duration: SessionDuration | "";
  setSelection: (mode: SessionMode, duration: SessionDuration) => void;
};

const BookingContext = createContext<BookingSelection | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<SessionMode | "">("");
  const [duration, setDuration] = useState<SessionDuration | "">("");

  const setSelection = useCallback(
    (nextMode: SessionMode, nextDuration: SessionDuration) => {
      setMode(nextMode);
      setDuration(nextDuration);
    },
    [],
  );

  const value = useMemo(
    () => ({ mode, duration, setSelection }),
    [mode, duration, setSelection],
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBookingSelection() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookingSelection must be used within BookingProvider");
  }
  return context;
}
