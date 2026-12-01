
import express, { Router } from "express"
import { registerUser } from "../controllers/auth.controller.js";
const route = express.Router()



// register user
route.post("/register", registerUser )




export default route;