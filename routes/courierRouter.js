const express = require("express")
const router = express.Router()
const courierController = require("../controllers/courierController")
const authMiddleware = require("../middlewares/authMiddleware")
const { roleMiddleware } = require("../middlewares/roleMiddleware")

router.get(
    "/couriers",
    authMiddleware,
    courierController.getCouriers
)

router.post(
    "/couriers",
    authMiddleware,
    roleMiddleware("admin"),
    courierController.createCourier
)

router.get(
    "/couriers/:id",
    authMiddleware,
    courierController.getCourierById
)

router.put(
    "/couriers/:id",
    authMiddleware,
    roleMiddleware("admin"),
    courierController.updateCourier
)

router.delete(
    "/couriers/:id",
    authMiddleware,
    roleMiddleware("admin"),
    courierController.deleteCourier
)

module.exports = router