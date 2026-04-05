import prisma from '../config/db.js';
import jwt from 'jsonwebtoken';
import {
  registerUser,
  loginUser
} from '../services/auth.service.js';
import { generateAccessToken } from '../utils/jwt.js';


// ✅ REGISTER
export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    res.json(user);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
};


// ✅ LOGIN (ACCESS + REFRESH TOKENS)
export const login = async (req, res) => {
  try {
    const { user, accessToken, refreshToken } =
      await loginUser(req.body.email, req.body.password);

    res.json({
      user,
      accessToken,
      refreshToken
    });
  } catch (e) {
    res.status(400).json({ message: e.message });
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