import express from "express";
import createUser from "../controller/user.controller.js";
import { Router } from "express";

const route = Router();

route.post("/User", createUser);

export default route;
