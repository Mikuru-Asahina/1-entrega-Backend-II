import express from "express"
import cookieParser from "cookie-parser"
import exphbs from "express-handlebars"
import path from "path"
import { fileURLToPath } from "url"

// Configuración y conexión
import envs from "./config/envs.js"
import { connectDB } from "./config/db.js"

// Routers
import sessionRoutes from "./routes/session.routes.js"
import viewsRoutes from "./routes/views.routes.js"
import orderRoutes from "./routes/orders.router.js";
import userRoutes from "./routes/users.router.js";
import businessRoutes from "./routes/business.router.js";
import cartsRouter from "./routes/carts.router.js";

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
app.use(cookieParser("SecretCookieKey"))

// Handlebars
app.engine("handlebars", exphbs.engine());
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "handlebars")

// Archivos estáticos
app.use(express.static(path.join(__dirname, "public")))

// Montar routers 
app.use("/", viewsRoutes)                   // GET /login, /register, /forgot-password, /reset-password, /current (vistas)
app.use("/api/sessions", sessionRoutes)     // POST /api/sessions/login, etc.
app.use("/api/orders", orderRoutes)
app.use("/api/users", userRoutes)
app.use("/api/business", businessRoutes)
app.use("/api/carts", cartsRouter)

/*
NOTA: el orden es importante: los middlewares antes de los routers; las rutas de vistas (/) montadas antes de la API no suelen interferir porque son GET, pero respeta consistencia.
*/

// Conexión a MongoDB
connectDB()

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`)
})
/*
//Llamar al puerto de manera compacta
app.listen(app.get("PORT"), () => {
  console.log(`Server on port http://localhost:${app.get("PORT")}`);
})
*/
