import { forwardRef, useImperativeHandle, useRef } from 'react';
import { createPortal } from 'react-dom';

// 1. Wrap the function in forwardRef. Note that (props, ref) are now separate arguments!
const Modal = forwardRef(function Modal({ children }, ref) {
  const dialogRef = useRef();

  // 2. Expose an object with custom functions that the parent can trigger remotely
  useImperativeHandle(ref, () => {
    return {
      open() {
        dialogRef.current.showModal(); // Triggers the native HTML dialog popup method
      }
    };
  });

  // 3. Connect our internal dialogRef to the native tag
  return createPortal(
    <dialog ref={dialogRef} className="backdrop:bg-stone-900/90 p-6 rounded-md shadow-md bg-stone-50">
      {children}
    </dialog>,
    document.getElementById('modal-root')
  );
});

export default Modal;