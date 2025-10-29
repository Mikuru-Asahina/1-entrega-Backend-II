module.exports = {
    port: process.env.PORT || 3000,
    mongodb_url: process.env.MONGODB_URL || null,
    jwt_secret: process.env.JWT_SECRET || "defaultSecret",
}
