import React from 'react';
import ReactDOM from 'react-dom';

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  header: string;
  children: React.ReactNode;
};

export default function Modal({ isOpen, onClose, header, children }: ModalProps) {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="modal-header">
          <h2>{header}</h2>
        </div>
        <div className="modal-content-inner">
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
