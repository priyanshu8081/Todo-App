import express from 'express';
import { login, register } from '../controller/user.controller.js';
import { createProduct, delProduct, editProduct, getProduct } from '../controller/product.controller.js';
import { verifyToken } from '../middleware/middleware.js';

export const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/create_product',verifyToken,createProduct);
router.get('/get_product',verifyToken,getProduct);
router.put('/edit_product/:id',verifyToken,editProduct);
router.delete('/del_product/:id',verifyToken,delProduct);