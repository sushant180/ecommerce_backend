// colorController.js
const Color = require('../models/colorModel'); // adjust the path as necessary

// Create a new Color
exports.createColor = async (req, res) => {
    try {
        const color = new Color({
            primaryName: req.body.primaryName,
            descriptiveName: req.body.descriptiveName,
            hexValue: req.body.hexValue
        });
        await color.save();
        res.status(201).send(color);
    } catch (error) {
        res.status(400).send(error);
    }
};

// Retrieve all Colors
exports.getAllColors = async (req, res) => {
    try {
        const colors = await Color.find({});
        res.status(200).send(colors);
    } catch (error) {
        res.status(500).send(error);
    }
};

// Retrieve a single Color by ID
exports.getColor = async (req, res) => {
    try {
        const color = await Color.findById(req.params.id);
        if (!color) {
            return res.status(404).send();
        }
        res.status(200).send(color);
    } catch (error) {
        res.status(500).send(error);
    }
};

// Update a Color by ID
exports.updateColor = async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['primaryName', 'descriptiveName', 'hexValue'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
        const color = await Color.findById(req.params.id);
        if (!color) {
            return res.status(404).send();
        }
        updates.forEach(update => color[update] = req.body[update]);
        await color.save();
        res.send(color);
    } catch (error) {
        res.status(400).send(error);
    }
};

// Delete a Color by ID
exports.deleteColor = async (req, res) => {
    try {
        const color = await Color.findByIdAndDelete(req.params.id);
        if (!color) {
            return res.status(404).send();
        }
        res.send(color);
    } catch (error) {
        res.status(500).send(error);
    }
};
