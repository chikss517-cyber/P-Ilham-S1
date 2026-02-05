import express from 'express'
import{
    getALLSeats,
    getSeatById,
    addSeat,
    editSeat,
    deleteSeat
} from '../controller/seats.controller.js'

const router = express.Router();

router.get('/', getALLSeats);
router.get('/:id', getSeatById);
router.post('/add/:id', addSeat);
router.put('/edit/:id', editSeat);
router.delete('/delete/:id', deleteSeat);

export default router;