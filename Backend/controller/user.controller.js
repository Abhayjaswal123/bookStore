import User from "../model/user.model.js";
import bcrypt from 'bcryptjs';

export const signup = async (req, res) => {
    try {
        const { fullname, email, password } = req.body;
        const user= await User.findOne({email});
        if(user){
            return res.status(400).json({message: "User already exists"});
        }
        const hashPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            fullname: fullname,
            email: email,
            password: hashPassword,
        });
        await newUser.save();
        res.status(201).json({message: "User registered successfully",
            user:{
                fullname: newUser.fullname,
                email: newUser.email,
                id: newUser._id
            }
        });
    }
    catch (error) {
        res.status(500).json({ message: "Internal server error" });
    }
};

export const login= async (req, res) => {
    try {
        const {email, password} = req.body;
        const user = await User.findOne({email});
        const isMatch = await bcrypt.compare(password, user.password);
        if(!user || !isMatch){
            return res.status(400).json({message: "Invalid username or password"});
        }
        res.status(200).json({message: "Login successful",user:{
            fullname: user.fullname,
            email: user.email,
            id: user._id
        }});
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
}
