import passport from "passport"
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt"
import envs from "./envs.js"

const { JWT_SECRET } = envs
// Extraer token desde cookies con seguridad y se encuentran firmadas
const cookieExtractor = (req) => {
    if (req?.signedCookies?.currentUser) {
        return req.signedCookies.currentUser
    }
    return null
}
export default function initializePassport() {
    passport.use(
        "current",
        new JwtStrategy(
            {
                jwtFromRequest: ExtractJwt.fromExtractors([cookieExtractor]),
                secretOrKey: JWT_SECRET
            },
            async (jwtPayload, done) => {
                try {
                    //const user = await UserModel.findById(jwtPayload.id || jwtPayload._id)
                    //if (!user) return done(null, false)
                    return done(null, jwtPayload);
                } catch (error) {
                    return done(error, false);
                }
            }
        )
    )
}

