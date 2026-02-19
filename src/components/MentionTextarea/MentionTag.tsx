import React from "react";
import type { User } from "../../types";
import { Avatar } from "./Avatar";
import styles from "./MentionTag.module.css";

interface MentionTagProps {
  user: User;
}

export const MentionTag: React.FC<MentionTagProps> = ({ user }) => (
  <span className={styles.tag}>
    <Avatar name={user.name} size={16} />
    <span className={styles.at}>@</span>
    {user.username}
  </span>
);