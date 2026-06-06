import React from 'react';

function TaskHeader({ onOpenModal }) {
  return (
    <div className="d-flex justify-content-between align-items-center mb-4">
      <h2 className="fw-bold m-0">Task List</h2>
      <button className="btn btn-add-task" id="btnOpenModal" onClick={onOpenModal}>
        <i className="ti-plus me-1" style={{ fontSize: '12px' }}></i> Add Task
      </button>
    </div>
  );
}

export default TaskHeader;