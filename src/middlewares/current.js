import passport from "passport"

export const current = (req, res, next) => {
    passport.authenticate("current", { session: false }, (err, user, info) => {
        if (err) return next(err);
        if (!user) {
            return res.status(401).render("login", {
                error: "Debes iniciar sesión para acceder a esta página"
            })
        }
        req.user = user
        next()
    })(req, res, next)
}

/*
import passport from "passport";

const current = passport.authenticate("current", { session: false });

export default current;

*/
