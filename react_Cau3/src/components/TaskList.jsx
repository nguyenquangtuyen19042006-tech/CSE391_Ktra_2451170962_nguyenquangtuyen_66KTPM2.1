import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, onChangeStatus, onDeleteTask, onEditTask }) {
  if (tasks.length === 0) {
    return <p className="text-center text-muted">Không có task nào. Hãy thêm task mới!</p>;
  }

  return (
    <div id="taskListContainer">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onChangeStatus={onChangeStatus}
          onDeleteTask={onDeleteTask}
          onEditTask={onEditTask}
        />
      ))}
    </div>
  );
}

export default TaskList;