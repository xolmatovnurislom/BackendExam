const express = require("express")
const router = express.Router()
const orderController = require("../controllers/orderController")
const order = require("../models/order")
const authMiddleware = require("../middlewares/authMiddleware")
const { roleMiddleware } = require("../middlewares/roleMiddleware")

router.get(
    "/orders",
    orderController.getOrders
)

router.get(
    "/orders/stats",
    orderController.getStats
)

router.post(
    "/orders",
    orderController.createOrder
)

router.get(
    "/orders/:id",
    orderController.getOrderById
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