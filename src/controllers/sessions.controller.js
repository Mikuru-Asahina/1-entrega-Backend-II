import SessionsService from "../services/sessions.service.js"
import UserDTO from "../dto/user.dto.js"

export default class SessionsController {
    static async register(req, res) {
        try {
            const newUser = await SessionsService.register(req.body)
            console.log("🟢 Usuario registrado correctamente:", newUser)
            res.status(201).json({
                status: "success",
                message: "Usuario registrado y carrito creado",
                newUser
            })
            //return res.redirect("/login") // Estoy enviando dos respuestas en el mismo request y eso es inválido
            /*
            Cuando utilizo los dos a la vez. es decir, res.json() y res.redirect() -> ⚠️PELIGRO
            Cuando hago este doble envío:
            1. res.json() manda respuesta → OK
            2. res.redirect() intenta mandar otra → Express la ignora o lanza un warning interno
            3. El flujo se corta antes de ejecutar correctamente el resto de la lógica
            */
        } catch (error) {
            res.status(400).render("register", { error: error.message })
        }
    }
    static async login(req, res) {
        try {
            const { email, password } = req.body
            const { token } = await SessionsService.login(email, password)
            res.cookie("currentUser", token, {
                httpOnly: true,
                signed: true,
                maxAge: 3600000,
            })
            res.redirect("/current")
        } catch (error) {
            res.status(401).render("login", { error: error.message })
        }
    }
    //VERSIÓN WEB → Renderiza la vista (HTML)
    static async currentView(req, res) {
        try {
            const sanitizedUser = new UserDTO(req.user)
            res.render("current", { user: sanitizedUser })
        } catch (error) {
            res.status(403).render("login", { error: error.message })
        }
    }
    //VERSIÓN API → Devuelve JSON (Postman)
    static async current(req, res) {
        try {
            if (!req.user) {
                return res.status(401).json({
                    status: "error",
                    message: "No hay usuario autenticado"
                })
            }
            const sanitizedUser = new UserDTO(req.user)
            res.status(200).json({status: "success", user: sanitizedUser})
        } catch (error) {
            res.status(500).json({status: "error", message: error.message})
        }
    }

    static logout(req, res) {
        res.clearCookie("currentUser")
        res.redirect("/login")
    }
    static async forgotPassword(req, res) {
    try {
        const { email } = req.body
        const link = await SessionsService.generateResetLink(email)
        // en producción solo se envía por correo
        res.render("checkEmail", { resetLink: link })
    } catch (error) {
        res.status(400).render("forgotPassword", { error: error.message })
    }
    }
    static async resetPassword(req, res) {
        try {
            const { token, password } = req.body
            await SessionsService.resetPassword(token, password)
            res.render("resetSuccess")
        } catch (error) {
            res.status(400).render("resetPassword", { error: error.message })
        }
    }

}

