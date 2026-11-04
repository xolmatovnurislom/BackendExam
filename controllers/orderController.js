const Order = require("../models/order")
const Courier = require("../models/courier")

exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("courier", "fullName phone")
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id).populate("courier", "fullName phone")

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            })
        }

        res.status(200).json(order)
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getStats = async (req, res) => {
    const stats = await Order.aggregate([
        {$group: {
            _id: "$status",
            count: {$sum: 1}
        }},
        {$sort: {count: -1}}
    ])

    res.status(200).json(stats)
}

exports.createOrder = async (req, res) => {
    try {
        const order = req.body

        if (order.price < 0) {
            return res.status(400).json({
                message: "Invalid price value"
            })
        }

        const courier = await Courier.findById(order.courier)

        if (!courier) {
            return res.status(404).json({
                message: "Courier not found"
            })
        }

        const newOrder = await Order.create(order)

        res.status(201).json({
            message: "Order created",
            newOrder
        })
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.updateOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndUpdate(
            req.params.id, req.body, {new: true}
        )

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            })
        }

        res.status(200).json({
            message: "Order updated",
            order
        })
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.deleteOrder = async (req, res) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id)

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            })
        }

        res.status(200).json({
            message: "Order deleted"
        })
    } catch (error) {
        res.status(500).json(error)
    }
}
