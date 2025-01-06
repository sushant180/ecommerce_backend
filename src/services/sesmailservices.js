const AWS = require('aws-sdk');
AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_Secret_access_key,
    region: 'ap-south-1',
});

const ses = new AWS.SES();

const sendEmail = async ({ to, subject, body }) => {
    try {
        const params = {
            Source: 'admin@crocoitalia.com', // Verified email address or domain
            Destination: {
                ToAddresses: [to], // Array of recipient email addresses
            },
            Message: {
                Subject: {
                    Data: subject,
                },
                Body: {
                    Html: {
                        Data: body, // HTML email body
                    },
                },
            },
        };

        const result = await ses.sendEmail(params).promise();
        console.log('Email sent:', result);
        return result;
    } catch (error) {
        console.error('Error sending email:', error);
        throw error;
    }
};

module.exports = { sendEmail };


