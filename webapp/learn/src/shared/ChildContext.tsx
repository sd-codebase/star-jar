import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import {
  addChild as storeAdd,
  currentChildId,
  loadChildren,
  removeChild as storeRemove,
  setCurrentChildId,
  updateChild as storeUpdate,
  type Child,
  type ChildError,
} from "./offline-store";
import { joinFromStarJar } from "./star-jar";

type ChildrenApi = {
  /** Every child on this device. */
  children: Child[];
  /** Who is playing now. Null before someone is picked. */
  current: Child | null;
  /** Pick who is playing. Null goes back to "Who is playing?". */
  choose: (id: string | null) => void;
  add: (name: string, face: string) => Child | ChildError;
  update: (id: string, patch: { name?: string; face?: string }) => Child | ChildError;
  remove: (id: string) => void;
};

const Ctx = createContext<ChildrenApi | null>(null);

/** First pick: the one saved for this app visit, or the only child if there is just one. */
function firstPick(list: Child[]): string | null {
  const saved = currentChildId();
  if (saved && list.some((c) => c.id === saved)) return saved;
  if (list.length === 1) {
    setCurrentChildId(list[0].id);
    return list[0].id;
  }
  return null;
}

/** All the children on this device, and who is playing now. */
export function ChildProvider({ children: kids }: { children: ReactNode }) {
  const [list, setList] = useState<Child[]>(() => {
    joinFromStarJar();
    return loadChildren();
  });
  const [currentId, setCurrentId] = useState<string | null>(() => firstPick(list));

  const choose = useCallback((id: string | null) => {
    setCurrentChildId(id);
    setCurrentId(id);
  }, []);

  const add = useCallback((name: string, face: string) => {
    const r = storeAdd(name, face);
    if (typeof r !== "string") setList(loadChildren());
    return r;
  }, []);

  const update = useCallback((id: string, patch: { name?: string; face?: string }) => {
    const r = storeUpdate(id, patch);
    if (typeof r !== "string") setList(loadChildren());
    return r;
  }, []);

  const remove = useCallback((id: string) => {
    storeRemove(id);
    const next = loadChildren();
    setList(next);
    setCurrentId((cur) => (cur === id ? null : cur));
  }, []);

  const current = list.find((c) => c.id === currentId) ?? null;
  const value = useMemo(() => ({ children: list, current, choose, add, update, remove }), [list, current, choose, add, update, remove]);
  return <Ctx.Provider value={value}>{kids}</Ctx.Provider>;
}

export function useChildren(): ChildrenApi {
  const v = useContext(Ctx);
  if (!v) throw new Error("useChildren must be inside ChildProvider");
  return v;
}

/** The child who is playing now. Only use it on pages shown after a child is picked. */
export function useChild(): Child {
  const { current } = useChildren();
  if (!current) throw new Error("No child is picked yet");
  return current;
}

/** Plain words for a ChildError. */
export const childErrorText = (e: ChildError): string =>
  e === "taken" ? "That name is already used. Please pick another name." : "Please type a name.";
