const getEmailTemplate = (firstname) => `
<!DOCTYPE html>
<html>
<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            margin: 0;
            padding: 0;
        }
        .email-container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .email-header {
            background-color: #007BFF;
            color: #ffffff;
            text-align: center;
            padding: 20px 10px;
        }
        .email-header h1 {
            margin: 0;
            font-size: 24px;
        }
        .email-body {
            padding: 20px;
            color: #333333;
            line-height: 1.6;
        }
        .email-body h2 {
            color: #007BFF;
            font-size: 20px;
        }
        .email-footer {
            background-color: #f1f1f1;
            text-align: center;
            padding: 10px 20px;
            font-size: 12px;
            color: #888888;
        }
        .email-footer a {
            color: #007BFF;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>Welcome to Croco Italia!</h1>
        </div>
        <div class="email-body">
            <h2>Hello ${firstname},</h2>
            <p>Thank you for registering on <strong>Croco Italia</strong>. Your account has been created successfully, and we are thrilled to have you on board!</p>
            <p>Feel free to explore our platform and take advantage of all the amazing features we offer.</p>
            <p>If you have any questions or need assistance, please don't hesitate to contact our support team.</p>
            <p>Best regards,</p>
            <p><strong>Team Croco Italia</strong></p>
        </div>
        <div class="email-footer">
            <p>&copy; 2024 Croco Italia. All rights reserved.</p>
            <p><a href="https://crocoitalia.com" target="_blank">Visit Our Website</a></p>
        </div>
    </div>
</body>
</html>
`;

module.exports = getEmailTemplate;
