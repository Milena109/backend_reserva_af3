import{Router} from 'express';
//import{reservas} from '../models/ReservaModel.js';
import { getReservas, getReservasByEstado, getReservaById, createReserva,updateReserva,deleteReserva } from '../controller/ReservaController.js';

const router = Router();    

router.get('/', getReservas);
router.get('/estado/:estado', getReservasByEstado);
router.get('/:id', getReservaById);
router.post('/', createReserva);
router.put('/:id', updateReserva);
router.delete('/:id', deleteReserva);

export default router;