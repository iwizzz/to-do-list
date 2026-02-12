
import React from "react";
import { ToDoItem } from "components/ToDoItem";
import styles from "./ToDoList.module.scss"
import { useAppSelector } from "lib/hooks/useAppSelector";
import { useRef, useState } from "react";
import { Modal } from "shared/ui";
import { useDispatch } from "react-redux";
import { addItem } from "store/reduser";

export function ToDoList() {
  const dispatch = useDispatch();

  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false)
  const [isDeleteMode, setIsDeleteMode] = useState<boolean>(false)

  const inputRef = useRef<HTMLInputElement | null>(null)

  const list = useAppSelector((state) => state.list)

  const handleOpenCreateModal = () => {
    setIsCreateModalOpen(true)
  }

  const handleCloseCreateModal = () => {
    setIsCreateModalOpen(false)

  }

  const handleToggleDeleteMode = () => {
    setIsDeleteMode(prev => !prev)

  }

  const onAddItem = () => {
    if (!inputRef.current || inputRef.current.value.length === 0) return

    dispatch(addItem({
      id: list.length,
      content: inputRef.current.value,

    }))

    handleCloseCreateModal()
  } 

  console.log(list)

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

        {list.map((item, index) => (
          <ToDoItem 
          key={item.id} 
          content={item.content}
          id={item.id}
          isDeleteMode={isDeleteMode}
          />
        ))}
      </ul>

      <Modal
      isOpen={isCreateModalOpen}
      onClose={handleCloseCreateModal}
      >
        <input type="text" name="" id="" ref={inputRef}/>
        <button onClick={onAddItem}>Добавить задачу</button>
      </Modal>
    </div>
  );
}

