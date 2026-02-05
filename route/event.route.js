import express from 'express';
import upload from '../middleware/upload.js';
import {
    getEventById,
    addEvent,
    editEvent,
    deleteEvent,
    getALLEvent
} from '../controller/event.controller.js';

const router = express.Router();

router.get('/', getALLEvent);
router.get('/:id', getEventById);
router.post('/add', upload.single('image'), addEvent);
router.put('/edit/:id', upload.single('image'), editEvent);
router.delete('/delete/:id', deleteEvent);

export default router;