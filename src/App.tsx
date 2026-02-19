import { MentionTextarea } from './components/MentionTextarea';
import styles from "./App.module.css";
import "./index.css";


export default function App() {
  return (
    <div className={styles.page}>
      <MentionTextarea />
    </div>
  );
}