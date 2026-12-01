const express = require("express")
const router = express.Router()
const orderController = require("../controllers/orderController")
const order = require("../models/order")
const authMiddleware = require("../middlewares/authMiddleware")
const { roleMiddleware } = require("../middlewares/roleMiddleware")

router.get(
    "/orders",
    authMiddleware,
    orderController.getOrders
)

router.get(
    "/orders/stats",
    orderController.getStats
)

router.get(
    "/orders/:id",
    orderController.getOrderById
)

router.post(
    "/orders",
    orderController.createOrder
)

router.put(
    "/orders/:id",
    orderController.updateOrder
)

router.delete(
    "/orders/:id",
    orderController.deleteOrder
)

module.exports = router