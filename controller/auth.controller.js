import md5 from "md5";
import jwt from "jsonwebtoken";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const secretKey = "chiko";

export const authenticate = async (req, res) => {
  const { email, password } = req.body;
  try {
    const userCek = await prisma.user.findFirst({
      where: {
        email: email,
        password: md5(password)
      }
    });

    if (userCek) {
      const payload = { 
        id: userCek.userID, 
        email: userCek.email,
        role: userCek.role 
      };

      const token = jwt.sign(payload, secretKey, { expiresIn: "1h" });

      res.status(200).json({
        success: true,
        logged: true,
        message: "Login success",
        token: token,
        data: userCek
      });
    } else {
      res.status(401).json({
        success: false,
        logged: false,
        message: "Invalid email or password"
      });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const authorize = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const token = authHeader.split(" ")[1];
      const verifiedUser = jwt.verify(token, secretKey);
      req.user = verifiedUser;
      next();
    } else {
      res.status(401).json({
        success: false,
        auth: false,
        message: "No token provided"
      });
    }
  } catch (error) {
    res.status(401).json({ success: false, message: "Invalid token" });
  }
};
