import React, { type RefObject } from "react";
import { createPortal } from "react-dom";
import type { User, MentionState } from "../../types";
import { Avatar } from "./Avatar";
import styles from "./MentionDropdown.module.css";

interface MentionDropdownProps {
  mentionState: MentionState;
  users: User[];
  activeIndex: number;
  dropdownRef: RefObject<HTMLDivElement | null>;
  onSelect: (user: User) => void;
  onHover: (index: number) => void;
}

export const MentionDropdown: React.FC<MentionDropdownProps> = ({
  mentionState,
  users,
  activeIndex,
  dropdownRef,
  onSelect,
  onHover,
}) => {
  const { coords } = mentionState;

  const content = (
    <div
      ref={dropdownRef}
      className={styles.dropdown}
      style={{ top: coords.top, left: coords.left }}
    >
      <div className={styles.label}>Пользователи</div>

      {users.length === 0 ? (
        <div className={styles.empty}>Пользователи не найдены</div>
      ) : (
        users.map((user, i) => (
          <DropdownItem
            key={user.id}
            user={user}
            isActive={i === activeIndex}
            onMouseDown={() => onSelect(user)}
            onMouseEnter={() => onHover(i)}
          />
        ))
      )}
    </div>
  );

  return createPortal(content, document.body);
};

interface DropdownItemProps {
  user: User;
  isActive: boolean;
  onMouseDown: () => void;
  onMouseEnter: () => void;
}

const DropdownItem: React.FC<DropdownItemProps> = ({
  user,
  isActive,
  onMouseDown,
  onMouseEnter,
}) => (
  <div
    className={`${styles.item} ${isActive ? styles.active : ""}`}
    onMouseDown={(e) => {
      e.preventDefault();
      onMouseDown();
    }}
    onMouseEnter={onMouseEnter}
  >
    <Avatar name={user.name} size={34} />

    <div className={styles.itemInfo}>
      <div className={styles.itemName}>{user.name}</div>
      <div className={styles.itemUsername}>@{user.username}</div>
    </div>

    {isActive && <span className={styles.enterHint}>↵</span>}
  </div>
);