
import { ToDoList } from "components";
import styles from "./App.module.scss"

function App() {

  
  return (
    <div className={styles.wrapper}>
      <main className={styles.main}>
        <h1 className={styles.title}>To-Do List</h1>
        <ToDoList/>
      </main>
    </div>
  );
}

export default App;
