import User from "../models/userModel.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const registerUser = async (req, res) => {

    try
    {

        const { name, email, password } = req.body

        if(!name || !email || !password)
        {
            return res.json({ success: false, message: "Missing Details" })
        }

        const existingUser = await User.findOne({ where: {email} })
        if(existingUser)
        {
            return res.json({ success: false, message: "Email already registered" })
        }

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        const newUser = await User.create({ name, email, password: hashedPassword, })
        const token = jwt.sign({ id: newUser.id }, process.env.JWT_SECRET, { expiresIn: "1h" })
        res.json({ success: true, token, user: { name:newUser.name, email: newUser.email } })
    }

    catch(error)
    {
        console.log(error)
        res.status(500).json({ success:false, message: error.message })
    }
}


const loginUser = async (req, res) => {
    try {
        
        const { email, password } = req.body;

        
        if (!email || !password) {
            console.log(req.body);  
            return res.status(400).json({ success: false, message: "Email and password are required" });
        }

        // Find the user by email
        const user = await User.findOne({ where: { email } });

        // If the user is not found
        if (!user) {
            return res.status(404).json({ success: false, message: "User does not exist" });
        }

        // Compare the entered password with the stored password
        const isMatch = await bcrypt.compare(password, user.password);

        // If the password does not match
        if (!isMatch) {
            return res.status(401).json({ success: false, message: "Invalid credentials" });
        }

        // Generate JWT token
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });

        // Send response with token and user info
        res.json({
            success: true,
            token,
            user: { name: user.name, email: user.email } 
        });
    } catch (error) {
        
        console.log(error);

        res.status(500).json({ success: false, message: error.message });
    }
};


const userCredits = async (req, res) => {
    try
    {
        const user = await User.findByPk(req.user.id)

        
        if(!user)
        {
            return res.status(404).json({ success: false, message: "User not found" })
        }


        // const user = await User.findByPk(req.user.Id)
        res.json({ success: true, credits: user.creditBalance, user: {name: user.name} })
    }

    catch(error)
    {
        // console.log(error.message)
        console.error("Error fetching credits: ", error)
        res.status(500).json({ success: false, message: error.message })
    }
}

export { registerUser, loginUser, userCredits }