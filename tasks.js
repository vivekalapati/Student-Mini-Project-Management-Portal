const express = require('express');
const { body, query, param } = require('express-validator');
const router = express.Router();
const validate = require('../middleware/validate');
const { getDb } = require('../db');

// ── Validation rules ──────────────────────────────────────────────────────────
const taskBody = [
  body('title')
    .trim()
    .notEmpty().withMessage('Title is required')
    .isLength({ max: 150 }).withMessage('Title must be ≤ 150 characters'),
  body('description')
    .optional()
    .isLength({ max: 1000 }).withMessage('Description must be ≤ 1000 characters'),
  body('status')
    .optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high']).withMessage('Invalid priority'),
  body('dueDate')
    .optional({ nullable: true, checkFalsy: true })
    .isISO8601().withMessage('dueDate must be a valid ISO 8601 date'),
  body('assignedTo')
    .optional()
    .isLength({ max: 100 }).withMessage('assignedTo must be ≤ 100 characters'),
];

// ── GET /api/tasks/stats ──────────────────────────────────────────────────────
router.get('/stats', async (req, res, next) => {
  try {
    const stats = await getDb().getStats();
    res.json({ success: true, data: stats });
  } catch (err) {
    next(err);
  }
});

// ── GET /api/tasks ────────────────────────────────────────────────────────────
router.get(
  '/',
  [
    query('search').optional().isString(),
    query('status').optional().isIn(['all', 'pending', 'in-progress', 'completed']),
    query('sort').optional().isIn(['newest', 'oldest']),
  ],
  validate,
  async (req, res, next) => {
    try {
      const { search = '', status = 'all', sort = 'newest' } = req.query;
      const tasks = await getDb().getAllTasks({ search, status, sort });
      res.json({ success: true, data: tasks, count: tasks.length });
    } catch (err) {
      next(err);
    }
  }
);

// ── GET /api/tasks/:id ────────────────────────────────────────────────────────
router.get('/:id', async (req, res, next) => {
  try {
    const task = await getDb().getTaskById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
});

// ── POST /api/tasks ───────────────────────────────────────────────────────────
router.post('/', taskBody, validate, async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;
    const task = await getDb().createTask({ title, description, status, priority, dueDate, assignedTo });
    res.status(201).json({ success: true, data: task, message: 'Task created successfully' });
  } catch (err) {
    next(err);
  }
});

// ── PUT /api/tasks/:id ────────────────────────────────────────────────────────
router.put('/:id', taskBody, validate, async (req, res, next) => {
  try {
    const { title, description, status, priority, dueDate, assignedTo } = req.body;
    const task = await getDb().updateTask(req.params.id, {
      title, description, status, priority, dueDate, assignedTo,
    });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, data: task, message: 'Task updated successfully' });
  } catch (err) {
    next(err);
  }
});

// ── PATCH /api/tasks/:id/status ───────────────────────────────────────────────
router.patch(
  '/:id/status',
  [body('status').isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status')],
  validate,
  async (req, res, next) => {
    try {
      const task = await getDb().updateTask(req.params.id, { status: req.body.status });
      if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
      res.json({ success: true, data: task, message: 'Status updated' });
    } catch (err) {
      next(err);
    }
  }
);

// ── DELETE /api/tasks/:id ─────────────────────────────────────────────────────
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await getDb().deleteTask(req.params.id);
    if (!deleted) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
