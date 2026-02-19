export interface User {
  id: number;
  username: string;
  name: string;
}

export interface MentionState {
  query: string;
  atIndex: number;
  coords: {
    top: number;
    left: number;
  };
}
