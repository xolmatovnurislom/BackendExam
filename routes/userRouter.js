const express = require("express")
const router = express.Router()
const userController = require("../controllers/userController")
const authMiddleware = require("../middlewares/authMiddleware")
const { roleMiddleware } = require("../middlewares/roleMiddleware")

router.get(
    "/users",
    authMiddleware,
    roleMiddleware("admin", "manager"),
    userController.getUsers
)

router.get(
    "/users/profile",
    authMiddleware,
    userController.getProfile
)

router.post(
    "/users/send-otp",
    userController.sendOtp
)

router.post(
    "/users/verify-otp",
    userController.verifyOtp
)

router.post(
    "/users/register",
    userController.registerUser
)

router.post(
    "/users/login",
    userController.loginUser
)

module.exports = router