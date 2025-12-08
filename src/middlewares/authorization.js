export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            const user = req.user // req.user viene de "current"
            if (!user) {
                return res.status(401).json({
                    status: "error",
                    message: "Usuario no autenticado. Iniciar sesión por favor"
                })
            }
            if (!allowedRoles.includes(user.role)) {
                //logger.warn(`User ${user.email} role ${user.role} denied access to ${req.method} ${req.originalUrl}`) -> esta parte es para BACKEND III
                return res.status(403).json({
                    status: "error",
                    message: "Acceso denegado: permisos insuficientes"
                })
            }
            next()
        } catch (error) {
            res.status(500).json({
                status: "error",
                message: error.message
            })
        }
    }
}

//"¿Tienes permitido hacer esto?" -> authorizeRoles

