const AWS = require('aws-sdk');
const fs = require('fs');
const path = require('path');

// Configure AWS SDK
AWS.config.update({
  accessKeyId: process.env.ACCESS_S3_KEY_ID,
  secretAccessKey: process.env.SECERT_S3_ACCESS_KEY,
  region: process.env.AWS_REGION
});

const s3 = new AWS.S3();

/**
 * Uploads a file to S3
 * @param {Object} file - The file object from multer (req.file)
 * @returns {Promise<String>} - The URL of the uploaded file
 */
const uploadToS3 = (file) => {
  return new Promise((resolve, reject) => {
    // const fileContent = fs.readFileSync(file.path);
    const fileName = `${Date.now()}-${file.originalname}`;

    const uploadParams = {
      Bucket: process.env.S3_BUCKET_NAME,
      Key: fileName,
      Body: file.buffer,
      ContentType: file.mimetype,
    //   ACL: 'public-read'
    };

    s3.upload(uploadParams, (err, data) => {
      if (err) {
        reject(err);
      } else {
        resolve(data.Location);
      }
    });
  });
};

module.exports = { uploadToS3 };
