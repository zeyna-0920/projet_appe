import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setFilter } from '../redux/taskSlice';
import Task from './Task';

const ListTask = () => {
  const { tasks, filter } = useSelector((state) => state.todo);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'done') return t.isDone;
    if (filter === 'notDone') return !t.isDone;
    return true;
  });

  return (
    <div>
      <div style={{ marginBottom: '15px' }}>
        <button onClick={() => dispatch(setFilter('all'))}>Toutes</button>
        <button onClick={() => dispatch(setFilter('done'))}>Faites</button>
        <button onClick={() => dispatch(setFilter('notDone'))}>À faire</button>
      </div>
      {filteredTasks.map((task) => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;