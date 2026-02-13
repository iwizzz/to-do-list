import { useEffect, useRef } from 'react'
import { useAppSelector } from './useAppSelector'
import { ToDoState } from 'store/reduser' 

const STORAGE_KEY = 'todo_data'

export const useSaveToLocalStorage = () => {
  const stateRef = useRef<ToDoState | null>(null)
  
  const toDoState = useAppSelector((state) => state.toDo)
  stateRef.current = toDoState

  useEffect(() => {
    const saveState = () => {
      const currentState = stateRef.current
      
      if (!currentState) return
      
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentState))
        console.log('✅ Сохранено:', currentState)
      } catch (error) {
        console.error('❌ Ошибка сохранения:', error)
      }
    }

    window.addEventListener('beforeunload', saveState)
    
    return () => {
      window.removeEventListener('beforeunload', saveState)
    }
  }, [])
}

export const loadToDoState = (): ToDoState | undefined => {
  try {
    const savedState = localStorage.getItem(STORAGE_KEY)
    if (savedState) {
      return JSON.parse(savedState)
    }
  } catch (error) {
    console.error('❌ Ошибка загрузки:', error)
  }
  return undefined
}