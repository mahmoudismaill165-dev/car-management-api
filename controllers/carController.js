const Car = require('../models/car');
const createCar = async (req, res) => {
    try {
        const { validationResult } = require('express-validator');
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({message: errors.array()[0].msg });
        }
        const newCar = new Car({
            ...req.body,
            owner: req.user.userId 
        });
        await newCar.save();
        res.status(201).json({ message: 'car added successfully', car: newCar });
    } catch (error) {
        res.status(500).json({ message: 'Error adding car', error: error.message });
    }
};
const getCars = async (req, res) => {
    try {
        const cars = await Car.find({owner : req.user.userId});
        res.status(200).json({
            message : "  Your cars list:",
            count : cars.length,
            cars
        });
    }catch (error){
            res.status(500).json({message: 'Error fetching cars', error: error.message });
    }
};
const deleteCars = async (req, res) => {
    try {
        const {id} = req.params;
        const cars = await Car.findByIdAndDelete(id);
          res.status(201).json(cars);
    }catch (error){
            res.status(500).json({message: 'Error' , error: error.message });
    }
};
const updateCars = async (req, res) => {
    try {
        const {id} = req.params
        const cars = await Car.findByIdAndUpdate(id , req.body, {new:true});
           res.status(201).json(cars);
    }catch (error){
            res.status(500).json({message: 'Error' , error: error.message });
    }
};
module.exports = { 
    createCar,
    getCars ,
    deleteCars,
    updateCars
};