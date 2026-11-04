const z = require("zod")

const registerValidator = z.object({
    fullName: z.string().min(2),
    email: z.string().email().transform((email) => email.toLowerCase()),
    password: z.string().min(8),
    role: z.string().default("user").optional(),
    isVerified: z.boolean().default(false),
    otp: z.string().min(6).optional(),
    otpExpires: z.date().optional()
})

const loginValidator = z.object({
    email: z.string().email().transform((email) => email.toLowerCase()),
    password: z.string().min(8)
})

module.exports = {registerValidator, loginValidator}