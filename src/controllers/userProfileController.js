const User = require('../models/User');
exports.getUserMail = async (req, res) => {
        try {
            // Retrieve user by userId
            const userid=req.params.userId;
            const user = await User.findOne({ userid }, 'email'); // Fetch only the 'email' field
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
    
            // Send response with the user's email
            res.status(200).json({ success: true, data: { email: user.email } });
        } catch (error) {
            // Handle errors
            res.status(500).json({ success: false, message: error.message });
        }
    };
    