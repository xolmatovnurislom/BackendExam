const Courier = require("../models/courier")

exports.getCouriers = async (req, res) => {
    try {
        const couriers = await Courier.find()

        res.status(200).json(couriers)
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.getCourierById = async (req, res) => {
    try {
        const courier = await Courier.findById(req.params.id)

        if (!courier) {
            return res.status(404).json({
                message: "Courier not found"
            })
        }

        res.status(200).json(courier)
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.createCourier = async (req, res) => {
    try {
        const courier = req.body

        const newCourier = await Courier.create(courier)

        res.status(201).json({
            message: "Courier created",
            newCourier
        })
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.updateCourier = async (req, res) => {
    try {
        const courier = await Courier.findByIdAndUpdate(
            req.params.id, req.body, {new: true}
        )

        if (!courier) {
            return res.status(404).json({
                message: "Courier not found"
            })
        }

        res.status(200).json({
            message: "Courier updated",
            courier
        })
    } catch (error) {
        res.status(500).send(error)
    }
}

exports.deleteCourier = async (req, res) => {
    try {
        const courier = await Courier.findByIdAndDelete(req.params.id)

        if (!courier) {
            return res.status(404).json({
                message: "Courier not found"
            })
        }

        res.status(200).json({
            message: "Courier deleted"
        })
    } catch (error) {
        res.status(500).send(error)
    }
}