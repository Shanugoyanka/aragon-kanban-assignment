import express from 'express';
import prisma from '../prismaClient.js';

const router = express.Router();

// GET /boards
router.get('/', async (req, res, next) => {
  try {
    const boards = await prisma.board.findMany({ include: { tasks: true } });
    res.json(boards);
  } catch (err) {
    next(err);
  }
});

// POST /boards
router.post('/', async (req, res, next) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const board = await prisma.board.create({ data: { title } });
    res.json({ ...board, tasks: [] });
  } catch (err) {
    next(err);
  }
});

// PUT /boards/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { title } = req.body;
    const { id } = req.params;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const board = await prisma.board.update({
      where: { id: Number(id) },
      data: { title },
    });
    res.json(board);
  } catch (err) {
    next(err);
  }
});

// DELETE /boards/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;

    // Delete all tasks first (FK constraint)
    await prisma.task.deleteMany({ where: { boardId: Number(id) } });

    // Delete board
    await prisma.board.delete({ where: { id: Number(id) } });

    res.json({ message: 'Board deleted successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
