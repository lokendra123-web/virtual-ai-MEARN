import generateToken from "../config/token.js"
import User from "../model/user.model.js"
import bcrypt from "bcryptjs"

// SIGNUP
export const signUp = async (req, res) => {
    try {

        const { name, email, password } = req.body

        // check existing email
        const existEmail = await User.findOne({ email })

        if (existEmail) {
            return res.status(400).json({
                message: "Email already exists!"
            })
        }

        // validate password
        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters!"
            })
        }

        // hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword
        })

        // generate token
        const token = await generateToken(user._id)

        // set cookie
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict",
            secure: false
        })

        return res.status(201).json({
            message: "Signup successful",
            user
        })

    } catch (error) {

        return res.status(500).json({
            message: `Signup error: ${error.message}`
        })

    }
}


// LOGIN
export const Login = async (req, res) => {
    try {

        const { email, password } = req.body

        // check user
        const user = await User.findOne({ email })

        if (!user) {
            return res.status(400).json({
                message: "Email does not exist!"
            })
        }

        // compare password
        const isMatch = await bcrypt.compare(
            password,
            user.password
        )

        if (!isMatch) {
            return res.status(400).json({
                message: "Incorrect password!"
            })
        }

        // generate token
        const token = await generateToken(user._id)

        // set cookie
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000,
            sameSite: "strict",
            secure: false
        })

        return res.status(200).json({
            message: "Login successful",
            user
        })

    } catch (error) {

        return res.status(500).json({
            message: `Login error: ${error.message}`
        })

    }
}


// LOGOUT
export const logout = async (req, res) => {
    try {

        res.clearCookie("token")

        return res.status(200).json({
            message: "Logout successfully"
        })

    } catch (error) {

        return res.status(500).json({
            message: `Logout error: ${error.message}`
        })

    }
}