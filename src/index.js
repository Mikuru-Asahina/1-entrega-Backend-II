import express from "express"
import cookieParser from "cookie-parser"
import passport from "passport"
import initializePassport from "./config/passport.js"
import exphbs from "express-handlebars"
import path from "path"
import { fileURLToPath } from "url"

// Configuración y conexión
import envs from "./config/envs.js"
import { connectDB } from "./config/db.js"

// Routers
import viewsRoutes from "./routes/views.routes.js"
import sessionRoutes from "./routes/session.routes.js"
import orderRoutes from "./routes/orders.router.js"
import userRoutes from "./routes/users.router.js"
import businessRoutes from "./routes/business.router.js"
import cartsRouter from "./routes/carts.router.js"
import productsRoutes from "./routes/products.routes.js"

//settings
const app = express()
app.set("PORT", envs.PORT)
//const port = app.get("PORT")
const port = envs.PORT || 3000

// Necesario para __dirname en ESM
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser(envs.COOKIE_SECRET))

// Inicializar Passport
initializePassport();
app.use(passport.initialize());

// Handlebars
app.engine("handlebars", exphbs.engine())
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "handlebars")

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")))

// Montar routers 
app.use("/", viewsRoutes)  
app.use("/api/sessions", sessionRoutes)    
app.use("/api/orders", orderRoutes)
app.use("/api/users", userRoutes)
app.use("/api/business", businessRoutes)
app.use("/api/carts", cartsRouter)
app.use("/api/products", productsRoutes)

// 404 Handler
app.use((req, res) => {
    res.status(404).render("404", { message: "Página no encontrada" })
})

// Conexión a MongoDB
try {
    await connectDB()
    app.listen(envs.PORT, () =>
        console.log(`Servidor corriendo en el puerto ${envs.PORT}`)
    );
} catch (err) {
    console.error("Error al iniciar el servidor:", err)
}

