import { generateToken } from "../utils/generateToken.js";
import * as userService from "../services/user.service.js";
import User from "../models/user.model.js";
import { deleteMediaFromCloudinary, uploadMedia } from "../utils/cloudinary.js";

export const createUserController = async (req, res) => {
    try {
        
        console.log("Received Data:", req.body);
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !password || !email || !confirmPassword) {
          return res.status(401).json({
            message: "All fields are required ",
          });
        }

        console.log("Creating user...");
        const user = await userService.createUser({
          name,
          email,
          password,
          confirmPassword,
        });
        const token = generateToken(res, user, `Welcome ${user.name}`);

        return res.status(201).json({ user , token});
    } catch (error) {
        console.error("Error:", error.message);
      return res.status(400).json({ message: error.message });
    }
}

export const loginController = async (req, res) => {
  try {
    console.log("Received Data:", req.body);
    const { email, password } = req.body;

    if (!password || !email) {
      return res.status(401).json({
        message: "All fields are required ",
      });
    }

    const user = await userService.loginUser({
      email,
      password
    });
    const token = generateToken(user);
    console.log(token);
    //set cookie separately 
     res.cookie("token", token, {
       httpOnly: true,
       sameSite: "strict",
       maxAge: 24 * 60 * 60 * 1000,
     });
    return res.status(201).json({ user, token });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(400).json({ message: error.message });
  }
};

export const logoutController = async (_, res) => {
  try {
    return res.status(201).cookie("token", "", { maxAge: 0 }).json({ 
      message:"Logged out Successfully"
    });
  } catch (error) {
    console.error("Error:", error.message);
    return res.status(400).json({ message: "Cant logged out" });
  }
};

export const getUserProfile = async (req, res) => { 
  try {
     const userId = req.id;
     const user = await User.findById(userId)
       .select("-password");
    console.log(user);
  return res.status(201).json({ user, message: "user data" });

  } catch (error) {
    return res.status(401).json({message:"Not got user data"})
  }
};

export const updateProfile = async (req, res) => {
  console.log(req.file);
  try {
    const userId = req.id;
    const { name } = req.body;
    const  profilePhoto  = req.file;
    const user = await User.findById(userId)
      .select("-password");
    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }
  
    if (user.photoURL) {
      const publicId = user.photoURL.split("/").pop().split(".")[0];
      deleteMediaFromCloudinary(publicId);
    }
    const cloudResponse = await uploadMedia(profilePhoto.path);
    const updatedData = { name, photoURL:cloudResponse.url };
    const updatedUser = await User.findByIdAndUpdate(userId, updatedData, { new: true }).select("-password");
    return res.status(201).json({ user:updatedUser,cloudResponse, message: "Profile updated" });
  
  } catch (error) {
      return res.status(401).json({ message: "Not got user data" });
  }
};