exports.roleMiddleware = (...roles) => {
    return (req, res, next) => {
        try {
            if (!req.user || !req.user.role) {
                return res.status(401).json({ message: "Token does not exist" })
            }

            if (!roles.includes(req.user.role)) {
                return res.status(403).json({ message: "Access denied"})
            }

            next()
        } catch (error) {
            res.status(500).send(error)
        }
    }
}