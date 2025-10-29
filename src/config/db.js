const mongoose = require("mongoose")
const envs = require("./envs.js")

async function connectDB() {
    try {
        if (!envs.mongodb_url) {
        throw new Error(
            "La variable de entorno mongodb_url está undefined. Revisa tu .env y asegúrate de lanzarlo con --env-file."
        )
        }
        await mongoose.connect(envs.mongodb_url)
        console.log("✅ Conectado a MongoDB Atlas");
    } catch (error) {
        console.error("❌ Error al conectar a MongoDB:", error.message)
        process.exit(1)
    }
}

module.exports = connectDB