import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// POST /tasks
router.post('/', async (req, res, next) => {
  try {
    const { title, description, status, boardId } = req.body;
    if (!title || !boardId) return res.status(400).json({ error: 'Title and boardId required' });

    const task = await prisma.task.create({ data: { title, description, status, boardId } });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// PUT /tasks/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, boardId } = req.body;

    const task = await prisma.task.update({
      where: { id: Number(id) },
      data: { title, description, status, boardId },
    });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

// DELETE /tasks/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({ where: { id: Number(id) } });
    res.json({ message: 'Task deleted' });
  } catch (err) {
    next(err);
  }
});

export default router;
