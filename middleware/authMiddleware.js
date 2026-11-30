let jwt = require("jsonwebtoken");
//let userModel = require("../Model/userModel");

const authMiddleware = async (req, res, next) => {
  if (
    req.header.authorization &&
    req.header.authorization.startsWith("Bearer")
  ) {
    let token = req.header.authorization.split(" ")[1];
    try {
      let decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid token" });
    }
  } else {
    res.status(401).json({ message: "Access denied. No token provided." });
  }
};
const adminMiddleware = async (req, res, next) => {
    if(req.user && req.user.isAdmin === true){
        next();
    }else{
        res.status(403).json({ message: "Access denied. Admin only." });
    }
}
module.exports = { authMiddleware, adminMiddleware };
