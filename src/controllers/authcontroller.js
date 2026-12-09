import { registerUser, loginUser } from "../services/authService.js";
import { generateToken } from "../utils/generateToken.js";

export const register = async (req, res, next) => {
  try {
    const user = await registerUser(req.body);
    const token = generateToken(user, res);
    res.status(201).json({ status: "success", data: { user, token } });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const user = await loginUser(req.body);
    const token = generateToken(user, res);
    res.status(200).json({ status: "success", data: { user, token } });
  } catch (error) {
    next(error);
  }
};

export const logout = (req, res) => {
  res.clearCookie("jwt", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
  });
  res.status(200).json({ status: "success", message: "Logged out successfully" });
};