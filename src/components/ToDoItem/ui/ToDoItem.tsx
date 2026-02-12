
import { FC } from "react";
import styles from "./ToDoItem.module.scss"
import { useDispatch } from "react-redux";
import { IToDoItem } from "shared/types";
import { deleteItem } from "store/reduser";

interface ToDoItemProps extends IToDoItem{
  isDeleteMode: boolean;
}

export const ToDoItem: FC<ToDoItemProps> =({
  content,
  id,
  isDeleteMode,
}) => {
  const dispatch = useDispatch();

  const onDeleteItem = () => {
    console.log(id)
    dispatch(deleteItem({
      id,
    }))
  }


  return (
    <li className={styles.item}>
      <p className={styles.content}>{content}</p>
      <div className={styles.buttonsWrppaper}>
        {isDeleteMode && 
          <button 
          className={styles.buttonDelete}
          onClick={onDeleteItem}
          >
            x
          </button>
        }
      </div>
    </li>
  );
}

