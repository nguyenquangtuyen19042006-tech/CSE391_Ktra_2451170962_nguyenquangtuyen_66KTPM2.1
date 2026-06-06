import React, { useState, useEffect } from 'react';
import TaskHeader from './components/TaskHeader';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';

function App() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const STORAGE_KEY = 'taskListData';

  // Truy vấn và nạp dữ liệu động đồng bộ (Ưu tiên LocalStorage -> data.json nếu trống)
  useEffect(() => {
    const loadTasksData = async () => {
      try {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (savedData) {
          setTasks(JSON.parse(savedData));
        } else {
          // Khi chạy ứng dụng bằng Vite, hãy đặt tệp data.json vào bên trong thư mục /public
          const response = await fetch('/data.json');
          if (!response.ok) {
            throw new Error('Không thể tải file data.json');
          }
          const data = await response.json();
          setTasks(data);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
      } catch (error) {
        console.error('Lỗi khi tải dữ liệu động:', error);
        setTasks([]);
      }
    };
    loadTasksData();
  }, []);

  // Hàm cập nhật trạng thái chung và đồng bộ lưu trữ xuống localStorage
  const saveTasksToStorage = (updatedTasks) => {
    setTasks(updatedTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedTasks));
  };

  // Nghiệp vụ: Xử lý thêm mới bản ghi dữ liệu
  const handleAddTask = (taskText, priority) => {
    const newTask = {
      id: Date.now(),
      task: taskText,
      priority: priority,
      status: 'To Do'
    };
    saveTasksToStorage([...tasks, newTask]);
  };

  // Nghiệp vụ: Thay đổi trạng thái tuần tự xoay vòng (To Do -> In Progress -> Done)
  const handleChangeStatus = (id) => {
    const statuses = ['To Do', 'In Progress', 'Done'];
    const updatedTasks = tasks.map(task => {
      if (task.id === id) {
        const currentIndex = statuses.indexOf(task.status);
        const nextIndex = (currentIndex + 1) % statuses.length;
        return { ...task, status: statuses[nextIndex] };
      }
      return task;
    });
    saveTasksToStorage(updatedTasks);
  };

  // Nghiệp vụ: Xóa bản ghi
  const handleDeleteTask = (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa task này?')) {
      const updatedTasks = tasks.filter(task => task.id !== id);
      saveTasksToStorage(updatedTasks);
    }
  };

  // Nghiệp vụ: Chỉnh sửa / Xem chi tiết bản ghi
  const handleEditTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      alert('Chức năng edit: ' + task.task);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '750px' }}>
      {/* Thành phần Header */}
      <TaskHeader onOpenModal={() => setIsModalOpen(true)} />
      
      {/* Thành phần Danh sách các công việc */}
      <TaskList 
        tasks={tasks} 
        onChangeStatus={handleChangeStatus}
        onDeleteTask={handleDeleteTask}
        onEditTask={handleEditTask}
      />

      {/* Thành phần Modal điều khiển thêm mới phần tử */}
      {isModalOpen && (
        <TaskModal 
          onCloseModal={() => setIsModalOpen(false)} 
          onAddTask={handleAddTask}
        />
      )}
    </div>
  );
}

export default App;