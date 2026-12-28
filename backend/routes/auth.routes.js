import express from "express"
import { Login, logout, signUp } from "../controller/auth.controller.js"

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/login", Login)
authRouter.get("/logout", logout)

export default authRouter