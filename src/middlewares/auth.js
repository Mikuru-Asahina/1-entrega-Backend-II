import { verifyToken } from "../utils/jwt.js"

export function authentication(req, res, next) {
    const token = req.signedCookies?.currentUser || req.cookies?.currentUser
    if (!token) {
        console.log("No se encontró la cookie currentUser")
        return res.redirect("/login")
    }

    const decoded = verifyToken(token)
    if (!decoded) {
        console.log("Token inválido o expirado")
        return res.redirect("/login")
    }
    req.user = decoded
    next()
}

//"¿Eres quien dices ser?" -> authentication