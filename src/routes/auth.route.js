
import express, { Router } from "express"
import { registerUser, logInUser, logOutUser, getMe} from "../controllers/auth.controller.js";
import { verifyJWT } from "../middleware/auth.middleware.js";
const route = express.Router()



// register route
route.post("/register", registerUser )
// logIn route
route.post("/login", logInUser)
// logOut route
route.post("/logout", logOutUser)
// get me route
route.get("/get-me", verifyJWT, getMe )




export default route;