// const express = require('express');
// const multer = require('multer');
// const path = require('path');
// const {
//   createContent,
//   getAllContent,
//   getContentById,
//   updateContent,
// } = require('../controllers/contentController');

// const router = express.Router();

// // Set up multer for file storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, path.join(__dirname, '../uploads')); // Save files in the 'uploads' directory
//   },
//   filename: (req, file, cb) => {
//     cb(null, Date.now() + path.extname(file.originalname)); // Unique filename with timestamp
//   },
// });

// const upload = multer({ storage: storage });

// // Routes
// router.post('/add-content', upload.single('file'), createContent);  // Create content with file upload
// router.get('/get-content', getAllContent);                          // Get all content
// router.get('/get-content-by-id/:id', getContentById);               // Get content by ID (fixed route syntax)
// router.put('/update-content/:id', upload.single('file'), updateContent); // Update content by ID with file upload

// module.exports = router;

const express = require('express');
const multer = require('multer');
const {
  createContent,
  getAllContent,
  getContentById,
  updateContent,
} = require('../controllers/contentController');

const router = express.Router();

// Set up multer to store files in memory
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Routes
router.post('/add-content', upload.single('file'), createContent);  // Create content with file upload
router.get('/get-content', getAllContent);                          // Get all content
router.get('/get-content-by-id/:id', getContentById);               // Get content by ID
router.put('/update-content/:id', upload.single('file'), updateContent); // Update content by ID with file upload

module.exports = router;
