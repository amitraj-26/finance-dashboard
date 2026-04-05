import prisma from '../config/db.js';
import jwt from 'jsonwebtoken';
import {
  registerUser,
  loginUser
} from '../services/auth.service.js';
import { generateAccessToken } from '../utils/jwt.js';


// ✅ REGISTER
// import prisma from '../config/db.js';
import bcrypt from 'bcrypt';

export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    console.log("BODY:", req.body); // DEBUG

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: role || 'VIEWER' // 🔥 IMPORTANT FIX
      }
    });

    res.json(user);

  } catch (err) {
    console.log(err);
    res.status(400).json({ message: err.message });
  }
};


// ✅ LOGIN (ACCESS + REFRESH TOKENS)


export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // check password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // generate token
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({
      accessToken: token,
      user
    });

  } catch (err) {
    console.log(err);
    res.status(400).json({ message: err.message });
  }
};


// 🔄 REFRESH ACCESS TOKEN
export const refresh = async (req, res) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(401).json({ message: 'No token provided' });
    }

    // check if token exists in DB
    const user = await prisma.user.findFirst({
      where: { refreshToken }
    });

    if (!user) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    // verify token
    jwt.verify(refreshToken, process.env.JWT_SECRET);

    // generate new access token
    const newAccessToken = generateAccessToken(user);

    res.json({ accessToken: newAccessToken });

  } catch (err) {
    res.status(403).json({ message: 'Token expired or invalid' });
  }
};


// 🚪 LOGOUT (CLEAR REFRESH TOKEN)
export const logout = async (req, res) => {
  try {
    await prisma.user.update({
      where: { id: req.user.id },
      data: { refreshToken: null }
    });

    res.json({ message: 'Logged out successfully' });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};