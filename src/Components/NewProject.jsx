import React from 'react';
import { useRef } from 'react';
import Modal from './Modal';

// 1. Change 'cancel' to 'onCancel' to match App.jsx exactly
export default function NewProject({ onAdd, onCancel }) {
  const titleRef = useRef();
  const descriptionRef = useRef();
  const dueDateRef = useRef();
  const modalRef = useRef();

  function handleSave() {
    const enteredTitle = titleRef.current.value;
    const enteredDescription = descriptionRef.current.value;
    const enteredDueDate = dueDateRef.current.value;
    
    if (
      enteredTitle.trim() === '' || 
      enteredDescription.trim() === '' || 
      enteredDueDate.trim() === ''
    ) {
      modalRef.current.open(); 
      return; 
    }

    onAdd({ title: enteredTitle, description: enteredDescription, dueDate: enteredDueDate });
  }

  return (
    <>
      {/* 2. Render the Modal so modalRef actually has something to point to! */}
      <Modal ref={modalRef}>
        <h2 className="text-xl font-bold text-stone-700 my-4">Invalid Input</h2>
        <p className="text-stone-600 mb-4">Oops... looks like you forgot to enter a value.</p>
        <p className="text-stone-600 mb-6">Please make sure you provide a valid value for every input field.</p>
        <form method="dialog" className="mt-4 text-right">
          <button className="px-4 py-2 bg-stone-700 text-stone-200 hover:bg-stone-800 rounded-md">Close</button>
        </form>
      </Modal>

      <div className="w-[35rem] mt-16">
        <menu className="flex items-center justify-end gap-4 my-4">
          {/* 3. Update this button to use onCancel */}
          <li><button onClick={onCancel} className="text-stone-800 hover:text-stone-950">Cancel</button></li>
          <li><button onClick={handleSave} className="px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950">Save</button></li>
        </menu>
        <div>
          <p className="flex flex-col gap-1 my-4">
            <label className="text-sm font-bold uppercase text-stone-500">Title</label>
            <input ref={titleRef} className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600" />
          </p>
          <p className="flex flex-col gap-1 my-4">
            <label className="text-sm font-bold uppercase text-stone-500">Description</label>
            <textarea ref={descriptionRef} className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600" />
          </p>
          <p className="flex flex-col gap-1 my-4">
            <label className="text-sm font-bold uppercase text-stone-500">Due Date</label>
            <input ref={dueDateRef} type="date" className="w-full p-1 border-b-2 rounded-sm border-stone-300 bg-stone-200 text-stone-600 focus:outline-none focus:border-stone-600" />
          </p>
        </div>
      </div>
    </>
  );
}