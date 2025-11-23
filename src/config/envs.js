export default {
    PORT: process.env.PORT || 3000,
    MONGODB_URL: process.env.MONGODB_URL || null,
    JWT_SECRET: process.env.JWT_SECRET || "defaultSecret",
    COOKIE_SECRET: process.env.COOKIE_SECRET || "defaultCookieKey",
}