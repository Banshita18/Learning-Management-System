import jwt from "jsonwebtoken";

// export const generateToken = async (res, user, message) => {
//   const token = jwt.sign(
//     {
//       userId: user._id,
//     },
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//     );
    
//     return res.status(201).cookie("token", token, { httpOnly: true, Samesite: 'strict', maxAge: 24 * 60 * 60 * 1000 }).json({
//         success: "true",
//         user
//     })
// };



export const generateToken = (user) => {
  return jwt.sign(
    { userId: user._id },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d",
    }
  );
};
