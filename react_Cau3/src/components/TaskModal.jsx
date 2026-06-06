import React, { useState } from 'react';

function TaskModal({ onCloseModal, onAddTask }) {
  const [taskInput, setTaskInput] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('High');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = () => {
    const trimmedValue = taskInput.trim();

    // Ràng buộc kiểm tra tính hợp lệ của dữ liệu đầu vào theo đúng mã nguồn gốc
    if (trimmedValue === '') {
      setErrorMessage('Lỗi: Tên Task không được để trống!');
      return;
    }

    if (trimmedValue.length > 100) {
      setErrorMessage('Lỗi: Tên Task không được vượt quá 100 ký tự!');
      return;
    }

    onAddTask(trimmedValue, selectedPriority);
    handleClose();
  };

  const handleClose = () => {
    setTaskInput('');
    setSelectedPriority('High');
    setErrorMessage('');
    onCloseModal();
  };

  return (
    <div className="card border-0 rounded-4 shadow-sm p-4 mt-5" style={{ backgroundColor: 'white' }} id="addTaskModal">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="fw-bold m-0">Add Task</h5>
        <i className="ti-close text-muted action-icon" id="btnCloseModal" onClick={handleClose} style={{ fontSize: '14px' }}></i>
      </div>
      
      {/* Trường nhập dữ liệu tên công việc */}
      <div className="mb-3">
        <label className="form-label text-muted" style={{ fontSize: '14px' }}>Task</label>
        <input 
          type="text" 
          className="form-control p-2 bg-light border-0" 
          id="taskInput" 
          style={{ borderRadius: '10px' }} 
          placeholder="Type your task here"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          autoFocus
        />
        {errorMessage && (
          <small className="text-danger d-block mt-1" id="errorMessage">{errorMessage}</small>
        )}
      </div>

      {/* Lựa chọn độ ưu tiên Priority */}
      <div className="mb-4">
        <label className="form-label text-muted" style={{ fontSize: '14px' }}>Priority</label>
        <div className="d-flex gap-2">
          <button 
            type="button" 
            className={`btn btn-sm px-3 priority-btn ${selectedPriority === 'High' ? 'active btn-danger' : 'btn-outline-danger'}`} 
            style={{ borderRadius: '8px' }}
            onClick={() => setSelectedPriority('High')}
          >
            High
          </button>
          <button 
            type="button" 
            className={`btn btn-sm px-3 priority-btn ${selectedPriority === 'Medium' ? 'active' : ''}`} 
            style={{ 
              borderRadius: '8px', 
              color: '#FFB020', 
              borderColor: '#FFB020',
              backgroundColor: selectedPriority === 'Medium' ? '#FFB020' : 'transparent',
              color: selectedPriority === 'Medium' ? '#fff' : '#FFB020'
            }}
            onClick={() => setSelectedPriority('Medium')}
          >
            Medium
          </button>
          <button 
            type="button" 
            className={`btn btn-sm px-3 priority-btn ${selectedPriority === 'Low' ? 'active btn-success' : 'btn-outline-success'}`} 
            style={{ borderRadius: '8px' }}
            onClick={() => setSelectedPriority('Low')}
          >
            Low
          </button>
        </div>
      </div>

      <div className="d-flex justify-content-end">
        <button 
          type="button" 
          className="btn px-4 py-2 text-white" 
          id="btnAddTask" 
          style={{ backgroundColor: '#7A3EF8', borderRadius: '10px', fontWeight: 500 }}
          onClick={handleSubmit}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default TaskModal;