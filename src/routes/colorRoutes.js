// colorRoutes.js
const express = require('express');
const router = express.Router();
const colorController = require('../controllers/colorController'); // adjust the path as necessary

router.post('/add-color', colorController.createColor);
router.get('/get-color', colorController.getAllColors);
router.get('/get-color-by-id/:id', colorController.getColor);
router.patch('/update-color/:id', colorController.updateColor);
router.delete('/delete-color/:id', colorController.deleteColor);

module.exports = router;