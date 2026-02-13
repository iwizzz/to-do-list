
import { FC, ReactNode } from "react";
import styles from "./Modal.module.scss"

import ReactDOM from 'react-dom';

interface ModalProps{
    isOpen: boolean;
    onClose: VoidFunction;
    children: ReactNode;
}

export const Modal: FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  
  return ReactDOM.createPortal(
    <div className={styles.wrapper} onMouseDown={onClose}>
      <div className={styles.modal} onMouseDown={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>,
    document.querySelector('body')!
  );
}