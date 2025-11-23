export const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        try {
            const user = req.user // req.user viene de "current"
            if (!user) {
                return res.status(401).json({
                    status: "error",
                    message: "Usuario no autenticado"
                })
            }
            if (!allowedRoles.includes(user.role)) {
                logger.warn(`User ${user.email} role ${user.role} denied access to ${req.method} ${req.originalUrl}`)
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

export const ensureOwnerOfCart = (req, res, next) => {
    try {
        const cartIdParam = req.params.cid
        const userCartId = req.user.cart?._id || req.user.cart
        if (!userCartId) {
            return res.status(403).json({
                status: "error",
                message: "El usuario no tiene un carrito asignado."
            })
        }
        if (String(cartIdParam) !== String(userCartId)) {
            return res.status(403).json({
                status: "error",
                message: "Solo puedes agregar productos a TU propio carrito."
            })
        }
        next()
        
    } catch (error) {
        return res.status(500).json({
            status: "error",
            message: "Error verificando propiedad del carrito."
        })
    }
}


//"¿Tienes permitido hacer esto?" -> authorizeRoles

