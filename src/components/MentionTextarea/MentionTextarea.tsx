import React from "react";
import { useMention } from "../../hooks/useMention";
import { MentionDropdown } from "./MentionDropdown";
import { MentionTag } from "./MentionTag";
import styles from "./MentionTextarea.module.css";

export const MentionTextarea: React.FC = () => {
  const {
    text,
    mentionState,
    filteredUsers,
    activeIndex,
    mentionedUsers,
    textareaRef,
    dropdownRef,
    handlers,
    selectUser,
    setActiveIndex,
    reset,
  } = useMention();

  const handleSend = () => {
    if (text.trim()) reset();
  };

  return (
    <div className={styles.root}>
      <div className={styles.card}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={text}
          onChange={handlers.onChange}
          onKeyDown={handlers.onKeyDown}
          onBlur={handlers.onBlur}
          placeholder="Напишите сообщение... используйте @ для упоминания"
          rows={5}
        />

        <div className={styles.footer}>
          <div className={styles.tagList}>
            {mentionedUsers.length > 0 ? (
              mentionedUsers.map((u) => <MentionTag key={u.id} user={u} />)
            ) : (
              <span className={styles.tagListEmpty}>
                Упомянутые пользователи появятся здесь
              </span>
            )}
          </div>

          <button
            className={styles.sendBtn}
            onClick={handleSend}
            disabled={!text.trim()}
          >
            Отправить
          </button>
        </div>
      </div>

      {mentionState && (
        <MentionDropdown
          mentionState={mentionState}
          users={filteredUsers}
          activeIndex={activeIndex}
          dropdownRef={dropdownRef}
          onSelect={selectUser}
          onHover={setActiveIndex}
        />
      )}
    </div>
  );
};