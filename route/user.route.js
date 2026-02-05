import express from 'express';
import {
   
    getUserById,
    addUser,
    editUser,
    deleteUser,
    getALLUser
} from '../controller/user.controller.js'
import { authenticate, authorize } from '../controller/auth.controller.js';
import { Isadmin } from '../middleware/role_validation.js';

const router = express.Router();

router.get('/', getALLUser)
router.get('/:id', getUserById);
router.post('/add', addUser);
router.post('/login', authenticate)
router.put('/edit/:id', authorize, Isadmin, editUser);
router.delete('/delete/:id',authorize,Isadmin, deleteUser);

export default router;