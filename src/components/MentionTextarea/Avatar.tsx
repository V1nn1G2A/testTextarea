import React from "react";
import styles from "./Avatar.module.css";

interface AvatarProps {
  name: string;
  size?: number;
}

const PALETTE = [
  "#6366f1", "#8b5cf6", "#ec4899",
  "#f59e0b", "#10b981", "#3b82f6", "#ef4444",
];

function getColor(name: string): string {
  return PALETTE[name.charCodeAt(0) % PALETTE.length];
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const Avatar: React.FC<AvatarProps> = ({ name, size = 32 }) => (
  <div
    className={styles.avatar}
    style={{
      width: size,
      height: size,
      fontSize: size * 0.38,
      background: getColor(name),
    }}
  >
    {getInitials(name)}
  </div>
);