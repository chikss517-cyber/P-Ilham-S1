import express from 'express';
import {
    getAllTickets,
    getTicketById,
    addTicket
} from '../controller/ticket.controller.js';

const router = express.Router();

router.get('/', getAllTickets);
router.get('/:id', getTicketById);
router.post('/add', addTicket);

export default router;
