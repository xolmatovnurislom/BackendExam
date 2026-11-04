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
    authMiddleware,
    roleMiddleware("admin", "manager"),
    orderController.getStats
)

router.get(
    "/orders/:id",
    authMiddleware,
    orderController.getOrderById
)

router.post(
    "/orders",
    authMiddleware,
    roleMiddleware("admin", "manager"),
    orderController.createOrder
)

router.put(
    "/orders/:id",
    authMiddleware,
    roleMiddleware("admin", "manager"),
    orderController.updateOrder
)

router.delete(
    "/orders/:id",
    authMiddleware,
    roleMiddleware("admin"),
    orderController.deleteOrder
)

module.exports = router