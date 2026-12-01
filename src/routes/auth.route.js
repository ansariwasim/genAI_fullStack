
import express, { Router } from "express"
import { registerUser, logInUser} from "../controllers/auth.controller.js";
const route = express.Router()



// register user
route.post("/register", registerUser )
// logIn user
route.post("/login", logInUser)




export default route;