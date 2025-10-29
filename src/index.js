const express = require("express")
const envs = require("./config/envs.js")
const connectDB = require("./config/db.js")
const cookieParser = require("cookie-parser")
const exphbs = require("express-handlebars")
const path = require("path")

// Routers
const usersRouter = require("./routes/session.routes.js")
const viewRoutes = require("./routes/views.routes.js")

//settings
const app = express()
app.set("PORT", envs.port)
const port = app.get("PORT")

// Conexión a MongoDB
connectDB()

// middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser("SecretCookieKey"))
app.use(express.static(path.join(__dirname, "public")))

// Configurar Handlebars
app.engine("handlebars", exphbs.engine());
app.set("views", path.join(__dirname, "views"))
app.set("view engine", "handlebars");

//Rutas de API's y Vistas
app.use("/api/users", usersRouter)
app.use("/", viewRoutes)

app.listen(port, () => {
    console.log(`Servidor corriendo en el puerto ${port}`)
})
/*
//Llamar al puerto de manera compacta
app.listen(app.get("PORT"), () => {
  console.log(`Server on port http://localhost:${app.get("PORT")}`);
})
*/
