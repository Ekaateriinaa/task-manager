const db = require('../db');

class StatsController {
  async getStats(req, res) {
    try {
      const result = await db.query(
        `SELECT 
          COUNT(*) as total,
          COUNT(CASE WHEN status = 'completed' THEN 1 END) as completed,
          COUNT(CASE WHEN status = 'pending' THEN 1 END) as pending
         FROM tasks 
         WHERE user_id = $1`,
        [req.userId]
      );

      res.json(result.rows[0]);
    } catch (error) {
      console.error('Get stats error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }
}

module.exports = new StatsController();