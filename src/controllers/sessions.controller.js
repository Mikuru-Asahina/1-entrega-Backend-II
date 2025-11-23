import SessionsService from "../services/sessions.service.js"
import UserDTO from "../dto/user.dto.js"

export default class SessionsController {
    static async register(req, res) {
        try {
            await SessionsService.register(req.body)
            res.redirect("/login")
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
    static async current(req, res) {
        try {
            const token = req.signedCookies.currentUser
            const decoded = SessionsService.validateCurrentUser(token)
            const sanitizedUser = new UserDTO(decoded)
            res.render("current", { user: sanitizedUser })
        } catch (error) {
            res.status(403).render("login", { error: error.message });
        }
    }
    static logout(req, res) {
        res.clearCookie("currentUser")
        res.redirect("/login")
    }

    static async forgotPassword(req, res) {
    try {
        const { email } = req.body;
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
            res.render("resetSuccess");
        } catch (error) {
            res.status(400).render("resetPassword", { error: error.message })
        }
    }

}
