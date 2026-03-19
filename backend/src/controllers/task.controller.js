const db = require('../db');

class TaskController {
  async getAll(req, res) {
    try {
      const result = await db.query(
        'SELECT * FROM tasks WHERE user_id = $1 ORDER BY created_at DESC',
        [req.userId]
      );
      res.json(result.rows);
    } catch (error) {
      console.error('Get tasks error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  async create(req, res) {
    try {
      const { title, description } = req.body;
      
      const result = await db.query(
        'INSERT INTO tasks (user_id, title, description) VALUES ($1, $2, $3) RETURNING *',
        [req.userId, title, description]
      );

      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Create task error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  async update(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      // Проверка принадлежности задачи пользователю
      const taskCheck = await db.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, req.userId]
      );

      if (taskCheck.rows.length === 0) {
        return res.status(404).json({ message: 'Task not found' });
      }

      const result = await db.query(
        'UPDATE tasks SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 AND user_id = $3 RETURNING *',
        [status, id, req.userId]
      );

      res.json(result.rows[0]);
    } catch (error) {
      console.error('Update task error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }

  async delete(req, res) {
    try {
      const { id } = req.params;

      // Проверка принадлежности задачи пользователю
      const taskCheck = await db.query(
        'SELECT * FROM tasks WHERE id = $1 AND user_id = $2',
        [id, req.userId]
      );

      if (taskCheck.rows.length === 0) {
        return res.status(404).json({ message: 'Task not found' });
      }

      await db.query(
        'DELETE FROM tasks WHERE id = $1 AND user_id = $2',
        [id, req.userId]
      );

      res.status(204).send();
    } catch (error) {
      console.error('Delete task error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
}

module.exports = new TaskController();