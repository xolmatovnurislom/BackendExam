const express = require("express")
const router = express.Router()
const courierController = require("../controllers/courierController")
const authMiddleware = require("../middlewares/authMiddleware")
const { roleMiddleware } = require("../middlewares/roleMiddleware")

router.get(
    "/couriers",
    courierController.getCouriers
)

router.post(
    "/couriers",
    courierController.createCourier
)

router.get(
    "/couriers/:id",
    courierController.getCourierById
)

router.put(
    "/couriers/:id",
    courierController.updateCourier
)

router.delete(
    "/couriers/:id",
    courierController.deleteCourier
)

module.exports = router