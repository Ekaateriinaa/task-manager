import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { tasks, stats } from '../services/api';

function Tasks() {
  const [tasksList, setTasksList] = useState([]);
  const [statsData, setStatsData] = useState({
    total: 0,
    completed: 0,
    pending: 0
  });
  const [newTask, setNewTask] = useState({
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await tasks.getAll();
      setTasksList(response.data);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      if (err.response?.status === 401) {
        handleLogout();
      }
    }
  };

  const fetchStats = async () => {
    try {
      const response = await stats.get();
      setStatsData(response.data);
    } catch (err) {
      console.error('Error fetching stats:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) return;

    try {
      const response = await tasks.create(newTask);
      setTasksList([response.data, ...tasksList]);
      setNewTask({ title: '', description: '' });
      fetchStats();
    } catch (err) {
      console.error('Error adding task:', err);
    }
  };

  const handleToggleStatus = async (task) => {
    try {
      const newStatus = task.status === 'completed' ? 'pending' : 'completed';
      const response = await tasks.update(task.id, newStatus);
      setTasksList(tasksList.map(t => 
        t.id === task.id ? response.data : t
      ));
      fetchStats();
    } catch (err) {
      console.error('Error updating task:', err);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await tasks.delete(id);
      setTasksList(tasksList.filter(t => t.id !== id));
      fetchStats();
    } catch (err) {
      console.error('Error deleting task:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return <div className="container">Загрузка...</div>;
  }

  return (
    <div className="container">
      <div className="tasks-header">
        <div className="user-info">
          <h2>Привет, {user.username}!</h2>
          <button onClick={handleLogout} className="logout-btn">
            Выйти
          </button>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <h3>Всего задач</h3>
            <p>{statsData.total || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Выполнено</h3>
            <p>{statsData.completed || 0}</p>
          </div>
          <div className="stat-card">
            <h3>В работе</h3>
            <p>{statsData.pending || 0}</p>
          </div>
        </div>

        <form onSubmit={handleAddTask} className="add-task-form">
          <input
            type="text"
            placeholder="Название задачи"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <input
            type="text"
            placeholder="Описание (необязательно)"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
          />
          <button type="submit">Добавить</button>
        </form>
      </div>

      <div className="tasks-list">
        {tasksList.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
            У вас пока нет задач. Создайте первую задачу!
          </div>
        ) : (
          tasksList.map(task => (
            <div key={task.id} className="task-item">
              <input
                type="checkbox"
                className="task-checkbox"
                checked={task.status === 'completed'}
                onChange={() => handleToggleStatus(task)}
              />
              <div className="task-content">
                <div className={`task-title ${task.status === 'completed' ? 'completed' : ''}`}>
                  {task.title}
                </div>
                {task.description && (
                  <div className="task-description">{task.description}</div>
                )}
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="delete-btn"
              >
                Удалить
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Tasks;