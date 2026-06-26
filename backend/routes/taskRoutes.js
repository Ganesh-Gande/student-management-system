const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const {
  getAllTasks, getTaskById, createTask, updateTask, updateTaskStatus, deleteTask,
} = require('../controllers/taskController');

const taskValidation = [
  body('title').notEmpty().withMessage('Title is required')
    .isLength({ min: 3 }).withMessage('Title must be at least 3 characters')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters')
    .trim(),
  body('description').optional()
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters').trim(),
  body('status').optional()
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status value'),
  body('priority').optional()
    .isIn(['low', 'medium', 'high']).withMessage('Invalid priority value'),
  body('dueDate').optional({ nullable: true })
    .isISO8601().withMessage('Invalid date format'),
];

const statusValidation = [
  body('status').notEmpty().withMessage('Status is required')
    .isIn(['pending', 'in-progress', 'completed']).withMessage('Invalid status value'),
];

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', taskValidation, validate, createTask);
router.put('/:id', taskValidation, validate, updateTask);
router.patch('/:id/status', statusValidation, validate, updateTaskStatus);
router.delete('/:id', deleteTask);

module.exports = router;
