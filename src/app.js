
import express from "express";
const app = express()

app.use(express.json())



// All Route Import Here
import auth from "./routes/auth.route.js"

// route with prefix
app.use("/api/v1/auth", auth)



export default app;