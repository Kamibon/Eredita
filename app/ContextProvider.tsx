import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useState,
} from "react";
import { Player } from "./_interfaces/interfaces";

interface State {
  players: Player[];
  currentPlayer: Player;
  setCurrentPlayer: Dispatch<SetStateAction<Player>>;
  setPlayers: Dispatch<SetStateAction<Player[]>>;
}

export const Context = createContext<State>({
  players: [],
  currentPlayer: {
    name: "",
    lives: 0,
  },
  setCurrentPlayer: () => {},
  setPlayers: () => {},
});

export default function ContextProvider({ children }: { children: ReactNode }) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [currentPlayer, setCurrentPlayer] = useState<Player>({
    name: "",
    lives: 0,
  });

  return (
    <Context.Provider
      value={{ players, setPlayers, currentPlayer, setCurrentPlayer }}
    >
      {children}
    </Context.Provider>
  );
}
