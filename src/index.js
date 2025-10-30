const express = require("express")
const cookieParser = require("cookie-parser")
const exphbs = require("express-handlebars")
const path = require("path")

// Configuración y conexión
const envs = require("./config/envs.js")
const connectDB = require("./config/db.js")

// Routers
const sessionRoutes = require("./routes/session.routes.js")
const viewsRoutes = require("./routes/views.routes.js")

//settings
const app = express()
app.set("PORT", envs.PORT)
//const port = app.get("PORT")
const port = envs.PORT || 3000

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
