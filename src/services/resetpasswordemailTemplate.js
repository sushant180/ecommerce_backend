const getResetPasswordTemplate = (firstname, resetLink) => `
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
            background-color: #28a745;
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
            color: #28a745;
            font-size: 20px;
        }
        .reset-button {
            display: inline-block;
            background-color: #28a745;
            color: #ffffff;
            padding: 12px 25px;
            border-radius: 5px;
            text-decoration: none;
            font-weight: bold;
            text-align: center;
            margin-top: 20px;
        }
        .email-footer {
            background-color: #f1f1f1;
            text-align: center;
            padding: 10px 20px;
            font-size: 12px;
            color: #888888;
        }
        .email-footer a {
            color: #28a745;
            text-decoration: none;
        }
    </style>
</head>
<body>
    <div class="email-container">
        <div class="email-header">
            <h1>Password Reset Request</h1>
        </div>
        <div class="email-body">
            <h2>Hello ${firstname},</h2>
            <p>We received a request to reset your password for your <strong>Croco Italia</strong> account.</p>
            <p>If you made this request, please click the button below to reset your password:</p>
            <a href="${resetLink}" class="reset-button">Reset Password</a>
            <p>If you did not request a password reset, you can safely ignore this email.</p>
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

module.exports = getResetPasswordTemplate;
