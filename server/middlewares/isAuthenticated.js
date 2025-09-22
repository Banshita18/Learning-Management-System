import jwt from "jsonwebtoken";

const isAuthenticated = async (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
             return res.status(401).json({ message: "Not authenticated" });
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decode);
        if (!decode) {
                  return res.status(401).json({ message: "Invalid token" });
        }
        req.id = decode.userId;
        next();
        // return res.status(201).json({message : "Success"})
    } catch (error) {
        console.log(error)
        return res.status(401).json({message:"Not authenticated"})
    }
}
export default isAuthenticated;