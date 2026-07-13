const userModel = require('../models/userModel');

//login controller
const loginController = async (req, res) => {
    try {
        console.log("BODY:", req.body);

        const { email, password } = req.body;

        const user = await userModel.findOne({ email, password });

        console.log("USER:", user);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.status(200).json({
            success: true,
            user
        });
    } catch (error) {
        console.log("LOGIN ERROR:", error);
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

//register  controller
const registerController = async (req, res) => {
    try {
        const newUser = new userModel(req.body);
        await newUser.save();
        res.status(201).json({
            success: true,
            newUser,
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            error
         });
    }
}

module.exports = { loginController, registerController };