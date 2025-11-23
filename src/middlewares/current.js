import passport from "passport";

export const current = passport.authenticate("current", { session: false })

/*
import passport from "passport";

const current = passport.authenticate("current", { session: false });

export default current;

*/

