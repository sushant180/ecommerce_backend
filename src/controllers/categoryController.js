// controllers/categoryController.js
const Category = require('../models/CategoryModel'); // Assuming this is the path to your Category model

// Create a new category
exports.createCategory = async (req, res) => {
    try {
        const { name, description, parentId } = req.body;
        const category = new Category({ name, description, parentId });
        const savedCategory = await category.save();
        res.status(201).json({ success: true, data: savedCategory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Get all categories and the total number of categories
exports.getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find();  // Retrieve all categories
        const total = await Category.countDocuments();  // Count the total number of categories

        res.status(200).json({
            success: true,
            total: total,  // Return the total count of categories
            data: categories  // Return the list of categories
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// Get a single category by ID
exports.getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.categoryId);
        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }
        res.status(200).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update a category
exports.updateCategory = async (req, res) => {
    try {
        const updatedCategory = await Category.findByIdAndUpdate(req.params.categoryId, req.body, { new: true, runValidators: true });
        if (!updatedCategory) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }
        res.status(200).json({ success: true, data: updatedCategory });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};

// Delete a category
exports.deleteCategory = async (req, res) => {
    try {
        const deletedCategory = await Category.findByIdAndDelete(req.params.categoryId);
        if (!deletedCategory) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }
        res.status(200).json({ success: true, message: 'Category deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};