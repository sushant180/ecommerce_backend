const Content = require('../models/contentModel');
const path = require('path');
const fs = require('fs');
const { uploadToS3 } = require('../services/s3Service'); 


exports.createContent = async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No image file provided' });
      }
  
      const { title, description } = req.body;
      const imageUrl = await uploadToS3(req.file);
  
      const newContent = new Content({ title, description, imageUrl });
      await newContent.save();
  
      res.status(201).json(newContent);
    } catch (err) {
      console.error('Error:', err);
      res.status(500).json({ error: err.message });
    }
  };
  
  exports.updateContent = async (req, res) => {
    try {
      const { id } = req.params;
      const { title, description } = req.body;
  
      if (!title || !description) {
        return res.status(400).json({ error: 'Title and description are required' });
      }
  
      const existingContent = await Content.findById(id);
      if (!existingContent) {
        return res.status(404).json({ error: 'Content not found' });
      }
  
      const updatedFields = { title, description };
  
      if (req.file) {
        const imageUrl = await uploadToS3(req.file);
  
        // Delete the old S3 object
        const oldKey = existingContent.imageUrl.split('/').pop();
        await s3.deleteObject({
          Bucket: process.env.S3_BUCKET_NAME,
          Key: oldKey
        }).promise();
  
        updatedFields.imageUrl = imageUrl;
      }
  
      const updatedContent = await Content.findByIdAndUpdate(id, updatedFields, {
        new: true,
        runValidators: true,
      });
  
      res.status(200).json(updatedContent);
    } catch (err) {
      console.error('Error:', err);
      res.status(500).json({ error: err.message });
    }
  };
// exports.createContent = async (req, res) => {
//     try {
//       // Check if the file was uploaded
//       if (!req.file) {
//         return res.status(400).json({ error: 'No image file provided' });
//       }

//       const { title, description } = req.body;

//       // Get the path of the uploaded file
//       const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

//       // Create a new content document
//       const newContent = new Content({ title, description, imageUrl });
//       await newContent.save();

//       res.status(201).json(newContent);
//     } catch (err) {
//       console.error('Error:', err); // Log the error for debugging
//       res.status(500).json({ error: err.message });
//     }
//   };


// Get all content
exports.getAllContent = async (req, res) => {
  try {
    const contents = await Content.find();
    res.status(200).json(contents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get content by ID
exports.getContentById = async (req, res) => {
  try {
    const { id } = req.params;
    const content = await Content.findById(id);
    if (!content) {
      return res.status(404).json({ error: 'Content not found' });
    }
    res.status(200).json(content);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// // Update content by ID
// exports.updateContent = async (req, res) => {
//     try {
//       const { id } = req.params;
//       const { title, description } = req.body;

//       // Validate input fields
//       if (!title || !description) {
//         return res.status(400).json({ error: 'Title and description are required' });
//       }

//       // Find the existing content by ID
//       const existingContent = await Content.findById(id);
//       if (!existingContent) {
//         return res.status(404).json({ error: 'Content not found' });
//       }

//       // Initialize updated fields
//       const updatedFields = { title, description };

//       // Check if a new image file is provided
//       if (req.file) {
//         // Define the new image path
//         const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;

//         // Delete the old image file if it exists
//         const oldImagePath = path.join(__dirname, '../uploads', path.basename(existingContent.imageUrl));
//         if (fs.existsSync(oldImagePath)) {
//           fs.unlinkSync(oldImagePath); // Remove old image from the server
//         }

//         // Add the new image URL to updated fields
//         updatedFields.imageUrl = imageUrl;
//       }

//       // Update the content in the database
//       const updatedContent = await Content.findByIdAndUpdate(id, updatedFields, {
//         new: true,
//         runValidators: true,
//       });

//       res.status(200).json(updatedContent);
//     } catch (err) {
//       console.error('Error:', err);
//       res.status(500).json({ error: err.message });
//     }
//   };