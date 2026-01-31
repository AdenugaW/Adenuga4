import UserModel from "../model/user.model.js";
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  const { password, ...others } = req.body;
  // check if a user is existing
  const isUser = await UserModel.findOne({ email: others.email });
  if (isUser) {
    return res.json({ message: "User already exist!!" });
  }
  try {
    const newUser = new UserModel({ password, ...others });
    const saveduser = await newUser.save();
    return res.json({ message: "You are successfully registered" });
  } catch (error) {}
};

export default createUser;
