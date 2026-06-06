import React from 'react';

function TaskItem({ task, onChangeStatus, onDeleteTask, onEditTask }) {
  // Bảng mã màu đồng bộ chính xác với logic priorityColors và statusColors trong file gốc
  const priorityColors = {
    'High': { color: '#DC2626', bgColor: '#FEE2E2' },
    'Medium': { color: '#FFB020', bgColor: '#FEF3C7' },
    'Low': { color: '#16A34A', bgColor: '#DCFCE7' }
  };

  const statusColors = {
    'To Do': { color: 'black', bgColor: '#ccc' },
    'In Progress': { color: 'black', bgColor: '#ccc' },
    'Done': { color: 'black', bgColor: '#ccc' }
  };

  const priorityColor = priorityColors[task.priority] || priorityColors['High'];
  const statusColor = statusColors[task.status] || statusColors['To Do'];
  const isCompleted = task.status === 'Done';

  // Xác định class cho vòng tròn tiến độ
  let progressClass = 'todo';
  if (task.status === 'In Progress') {
    progressClass = 'in-progress';
  } else if (task.status === 'Done') {
    progressClass = 'done';
  }

  return (
    <div className="card task-card" id={`task-${task.id}`}>
      <div className="card-body d-flex align-items-center justify-content-between p-3">
        {/* Nội dung Tên Task */}
        <div style={{ width: '35%' }}>
          <small className="text-muted d-block" style={{ fontSize: '12px' }}>Task</small>
          <span 
            className="fw-semibold" 
            
          >
            {task.task}
          </span>
        </div>
        
        {/* Độ ưu tiên Priority */}
        <div style={{ width: '20%' }}>
          <small className="text-muted d-block" style={{ fontSize: '12px' }}>Priority</small>
          <span className="fw-bold" style={{ color: priorityColor.color, fontSize: '14px' }}>
            {task.priority}
          </span>
        </div>
        
        {/* Trạng thái Status Badge */}
        <div className="text-center" style={{ width: '20%' }}>
          <span 
            className="status-badge" 
            style={{ backgroundColor: statusColor.bgColor, color: statusColor.color }}
            onClick={() => onChangeStatus(task.id)}
          >
            {task.status}
          </span>
        </div>
        
        {/* Vòng tròn tiến trình & Các icon thao tác */}
        <div className="d-flex align-items-center gap-3" style={{ width: '25%', justifyContent: 'flex-end' }}>
          <span className={`circle-progress ${progressClass}`}></span>
          <i 
            className="ti-pencil action-icon text-secondary" 
            onClick={() => onEditTask(task.id)} 
            title="Edit"
          ></i>
          <i 
            className="ti-trash action-icon text-danger" 
            onClick={() => onDeleteTask(task.id)} 
            title="Delete"
          ></i>
        </div>
      </div>
    </div>
  );
}

export default TaskItem;