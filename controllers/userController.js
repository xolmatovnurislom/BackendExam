const User = require("../models/user")
const { registerValidator, loginValidator } = require("../validators/userValidator")
const bcrypt = require("bcrypt")
const generateToken = require("../utils/generateToken")
const transporter = require("../config/mail")

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password")

        res.status(200).json(users)
    } catch (error) {
        res.status(500).send(error)
    }
    
}

exports.getProfile = async (req, res) => {
    const user = await User.findById(req.user.id).select("-password -otp -otpExpires")
    res.status(200).json({
        message: "Welcome to your profile",
        user
    })
}

exports.registerUser = async (req, res) => {
    try {
       const validation = registerValidator.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                message: "Validation failed"
            })
        }

        const {fullName, email, password} = validation.data

        const isExisting = await User.findOne({email})

        if (isExisting) {
            return res.status(409).json({
                message: "Email already exists"
            })
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            fullName, email, password: hashedPassword
        })

        const userObject = newUser.toObject()

        delete userObject.password

        res.status(201).json({
            message: "User registered",
            userObject
        }) 
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.loginUser = async (req, res) => {
    try {
        const validation = loginValidator.safeParse(req.body)

        if (!validation.success) {
            return res.status(400).json({
                message: "Validation failed"
            })
        }

        const {email, password} = validation.data

        const found = await User.findOne({email})

        if (!found) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const isMatch = await bcrypt.compare(password, found.password)

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            })
        }

        const token = await generateToken(found)

        res.status(200).json({
            message: "Logged in",
            token
        })
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.sendOtp = async (req, res) => {
    try {
        const {email} = req.body

        if (!email) {
            return res.status(400).json({
                message: "email is required"
            })
        }

        const found = await User.findOne({email})

        if (!found) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const otp = Math.floor(100000 + Math.random() * 900000)

        await transporter.sendMail({
            from: "xolmatovnurislomdev@gmail.com",
            to: email,
            subject: "OTP code",
            text: `Your OTP code: ${otp}`
        })

        const time = new Date(Date.now() + 5 * 60 * 1000)

        found.otp = otp
        found.otpExpires = time

        await found.save()
        res.status(200).json({
            message: "otp sent"
        })
    } catch (error) {
        res.status(500).send(error)
    }
    
}

exports.verifyOtp = async (req, res) => {
    try {
        const {email, otp} = req.body

        if (!email || !otp) {
            return res.status(400).json({
                message: "email and otp are required"
            })
        }

        const found = await User.findOne({email})

        if (!found) {
            return res.status(404).json({
                message: "Email not found"
            })
        }

        if (found.otpExpires && new Date() > found.otpExpires) {
            return res.status(400).json({
                message: "expired otp"
            })
        }

        if (found.otp !== otp) {
            return res.status(400).json({
                message: "Invalid otp"
            })
        }

        found.isVerified = true
        found.otp = null
        found.otpExpires = null
        await found.save()

        res.status(200).json({
            message: "otp verified"
        })
    } catch (error) {
        res.status(500).send(error)
    }
}