import User from "../models/user.model.js";
import bcrypt from "bcryptjs";

export const createUser = async ({ name, email, password, confirmPassword }) => {

    if (!email || !password) {
      throw new Error("Email and password are required");
    }
    if (password !== confirmPassword) {
      throw new Error("password and confirm password are not same");
    }
    let user = await User.findOne({ email });
    const hashedPassword = await bcrypt.hash(password, 10);
    if (user) {
         throw new Error("User already exists"); 
    }
    user = await User.create({ name, email, password: hashedPassword});
    return user;
}
export const loginUser = async ({  email, password}) => {
  if (!email || !password) {
    throw new Error("Email and password are required");
  }
  let user = await User.findOne({ email });
  const isPasswordMatch = await bcrypt.compare(password, user.password)
  if (user && isPasswordMatch) {
      return user;
  }
   throw new Error("email or password dont exist ");
};