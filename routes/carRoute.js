const express = require('express');
const authMiddleware = require('../Middleware/authMiddleware');
const routes = express.Router();

const {createCar, getCars ,deleteCars, updateCars} = require('../controllers/carController');
const { body } = require('express-validator');

routes.post('/add', authMiddleware, [
    body ('brand').notEmpty().withMessage('Car brand is required'),
    body ('price').isNumeric().withMessage('Price must be a number'),
] ,createCar);

routes.get ('/all', authMiddleware , getCars);
routes.delete('/:id',deleteCars);
routes.put('/update/:id',updateCars);
module.exports = routes;