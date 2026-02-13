
import { FC, useEffect, useRef, useState } from "react";
import styles from "./ToDoItem.module.scss"
import { useDispatch } from "react-redux";
import { IToDoItem } from "shared/types";
import { deleteItem, editContent } from "store/reduser";
import clsx from "clsx";
import { AutoResizeTextarea } from "shared/ui";

interface ToDoItemProps extends IToDoItem{
  isDeleteMode: boolean;
  isEditMode: boolean;
}

export const ToDoItem: FC<ToDoItemProps> =({
  content,
  id,
  checked,
  isDeleteMode,
  isEditMode,
}) => {
  const dispatch = useDispatch();

  const [text, setText] = useState<string>(content)
  const [isChecked, setIsChecked] = useState<boolean>(checked)


  const onDeleteItem = () => {
    if (!isDeleteMode) return
    dispatch(deleteItem({
      id,
    }))
  }
  const onChangeContent = () => {


    dispatch(editContent({
      id,
      content: text,
      checked: isChecked
    }))
  }

  useEffect(() => {
    console.log(1)
    onChangeContent()
  }, [text, isChecked])
  


  return (
    <li 
    className={clsx(
      styles.item, 
      {
        [styles.deleteMode]: isDeleteMode,
      }
    )} 
    onClick={onDeleteItem}>
      <p className={styles.content}>
        <input 
        type="checkbox" 
        disabled={isDeleteMode} 
        className={styles.taskOrder} 
        onChange={() => setIsChecked(prev => !prev)}
        checked={isChecked}
        />
        {isEditMode ? 
          <AutoResizeTextarea
            className={clsx(styles.text, styles.textInput)}
            value={text}
            onChange={(event) => {
              setText(event.currentTarget.value);
            }}
          />
          :
          <span className={styles.text}>{text}</span>
        }
      </p>
    </li>
  );
}

