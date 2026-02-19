import { useState, useRef, useCallback, useEffect, type RefObject } from "react";
import type { User, MentionState } from "../types";
import { MOCK_USERS } from "../mocks/users";
import { getCaretCoordinates } from "../utils/getCaretCoordinates";

interface UseMentionReturn {
  text: string;
  mentionState: MentionState | null;
  filteredUsers: User[];
  activeIndex: number;
  mentionedUsers: User[];
  textareaRef: RefObject<HTMLTextAreaElement | null>;
  dropdownRef: RefObject<HTMLDivElement | null>;
  handlers: {
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    onBlur: () => void;
  };
  selectUser: (user: User) => void;
  setActiveIndex: React.Dispatch<React.SetStateAction<number>>;
  reset: () => void;
}

export function useMention(): UseMentionReturn {
  const [text, setText] = useState("");
  const [mentionState, setMentionState] = useState<MentionState | null>(null);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mentionedUsers, setMentionedUsers] = useState<User[]>([]);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const stateRef = useRef({ text, mentionState });
  useEffect(() => {
    stateRef.current = { text, mentionState };
  });

  const closeMention = useCallback(() => setMentionState(null), []);

  const openMention = useCallback(
    (ta: HTMLTextAreaElement, atIndex: number, query: string) => {
      const rawCoords = getCaretCoordinates(ta, atIndex);
      const lineHeight = parseInt(getComputedStyle(ta).lineHeight) || 20;

      setMentionState({
        query,
        atIndex,
        coords: {
          top: rawCoords.top + lineHeight + 6,
          left: rawCoords.left,
        },
      });

      const q = query.trim().toLowerCase();
      setFilteredUsers(
        q === ""
          ? MOCK_USERS
          : MOCK_USERS.filter(
              (u) =>
                u.username.toLowerCase().includes(q) ||
                u.name.toLowerCase().includes(q)
            )
      );
      setActiveIndex(0);
    },
    []
  );

  const onChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const val = e.target.value;
      setText(val);

      const pos = e.target.selectionStart ?? val.length;
      const textBefore = val.slice(0, pos);

      const match = textBefore.match(/(^|[\s\n])@([\p{L}\d_]*)$/u);

      if (match) {
        const atIndex = textBefore.lastIndexOf("@");
        const query = match[2];
        openMention(e.target, atIndex, query);
      } else {
        closeMention();
      }
    },
    [openMention, closeMention]
  );

  const selectUser = useCallback(
    (user: User) => {
      const { text: currentText, mentionState: currentMs } = stateRef.current;
      const ta = textareaRef.current;
      if (!currentMs || !ta) return;

      const pos = ta.selectionStart ?? currentText.length;
      const before = currentText.slice(0, currentMs.atIndex);
      const after = currentText.slice(pos);
      const inserted = `@${user.username} `;
      const newPos = before.length + inserted.length;

      setText(`${before}${inserted}${after}`);
      setMentionedUsers((prev) =>
        prev.some((u) => u.id === user.id) ? prev : [...prev, user]
      );
      closeMention();

      requestAnimationFrame(() => {
        ta.focus();
        ta.setSelectionRange(newPos, newPos);
      });
    },
    [closeMention]
  );

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (!mentionState) return;

      switch (e.key) {
        case "ArrowDown":
          e.preventDefault();
          setActiveIndex((i) => Math.min(i + 1, filteredUsers.length - 1));
          break;
        case "ArrowUp":
          e.preventDefault();
          setActiveIndex((i) => Math.max(i - 1, 0));
          break;
        case "Enter":
        case "Tab":
          if (filteredUsers[activeIndex]) {
            e.preventDefault();
            selectUser(filteredUsers[activeIndex]);
          }
          break;
        case "Escape":
          e.preventDefault();
          closeMention();
          break;
      }
    },
    [mentionState, filteredUsers, activeIndex, selectUser, closeMention]
  );

  const onBlur = useCallback(() => {
    setTimeout(() => {
      if (
        dropdownRef.current &&
        document.activeElement &&
        dropdownRef.current.contains(document.activeElement)
      )
        return;
      closeMention();
    }, 150);
  }, [closeMention]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideTa = textareaRef.current?.contains(target);
      const insideDd = dropdownRef.current?.contains(target);
      if (!insideTa && !insideDd) closeMention();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [closeMention]);

  const reset = useCallback(() => {
    setText("");
    setMentionedUsers([]);
    closeMention();
  }, [closeMention]);

  return {
    text,
    mentionState,
    filteredUsers,
    activeIndex,
    mentionedUsers,
    textareaRef,
    dropdownRef,
    handlers: { onChange, onKeyDown, onBlur },
    selectUser,
    setActiveIndex,
    reset,
  };
}