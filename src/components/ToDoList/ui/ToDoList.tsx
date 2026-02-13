
import React, { use, useEffect } from "react";
import { ToDoItem } from "components/ToDoItem";
import styles from "./ToDoList.module.scss"
import { useAppSelector } from "lib/hooks/useAppSelector";
import { useRef, useState } from "react";
import { Modal } from "shared/ui";
import { useDispatch } from "react-redux";
import { addItem } from "store/reduser";
import { useSaveToLocalStorage } from "lib/hooks";

export function ToDoList() {
  const dispatch = useDispatch();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false)
  const [isDeleteMode, setIsDeleteMode] = useState<boolean>(false)
  const [isEditMode, setIsEditMode] = useState<boolean>(false)

  const inputRef = useRef<HTMLTextAreaElement | null>(null)

  const list = useAppSelector((state) => state.toDo.list)

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true)
  }

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false)

  }

  const handleToggleDeleteMode = () => {
    if (isEditMode || list.length === 0) setIsEditMode(false);
    setIsDeleteMode(prev => !prev)

  }

  const handleToggleEditMode = () => {
    if (isDeleteMode || list.length === 0) setIsDeleteMode(false);
    setIsEditMode(prev => !prev)

  }

 

  const onAddItem = () => {
    if (!inputRef.current || inputRef.current.value.length === 0) return

    dispatch(addItem({
      content: inputRef.current.value,
    }))

    handleCloseCreateModal()
  } 

  useEffect(() => {
    if (list.length === 0) setIsDeleteMode(false)
  }, [list])

  useSaveToLocalStorage()


  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <h4 className={styles.title}>Список дел на сегодня</h4>
        <div className={styles.buttonsWrapper}>
          <button 
          className={styles.addButton}
          onClick={handleOpenCreateModal}
          >
            +
          </button>
          <button 
          className={styles.editButton}
          onClick={handleToggleEditMode}
          >
            /
          </button>
          <button 
          className={styles.deleteModButton}
          onClick={handleToggleDeleteMode}
          >
            x
          </button>
        </div>
      </div>
      <ul className={styles.list}>
        {list.length === 0 && (
          <p className={styles.notFoundText}>Список задач пуст</p>
        )}

        {list.map((item) => (
          <ToDoItem 
          key={item.id} 
          content={item.content}
          id={item.id}
          checked={item.checked}
          isDeleteMode={isDeleteMode}
          isEditMode={isEditMode}
          />
        ))}
      </ul>

      <Modal
      isOpen={isCreateModalOpen}
      onClose={handleCloseCreateModal}
      >
        <div className={styles.modalContent}>
          <div className={styles.inputWrapper}>
            <label htmlFor="createTask">Добавление задачи</label>
            <textarea name="createTask" id="" ref={inputRef}/>
          </div>
          <button onClick={onAddItem} className={styles.addTaskButton}>Добавить задачу</button>
        </div>
        
      </Modal>
    </div>
  );
}

