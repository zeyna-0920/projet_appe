import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/taskSlice';

const Task = ({ task }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.description);
  const dispatch = useDispatch();

  const handleUpdate = () => {
    dispatch(editTask({ id: task.id, newDescription: editedText }));
    setIsEditing(false);
  };

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', alignItems: 'center' }}>
      <input 
        type="checkbox" 
        checked={task.isDone} 
        onChange={() => dispatch(toggleTask(task.id))} 
      />

      {isEditing ? (
        <>
          <input value={editedText} onChange={(e) => setEditedText(e.target.value)} />
          <button onClick={handleUpdate}>OK</button>
        </>
      ) : (
        <>
          <span style={{ textDecoration: task.isDone ? 'line-through' : 'none', flex: 1 }}>
            {task.description}
          </span>
          <button onClick={() => setIsEditing(true)}>Modifier</button>
        </>
      )}
    </div>
  );
};

export default Task;