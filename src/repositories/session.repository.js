import SessionsDAO from "../dao/session.dao.js"

export default class SessionsRepository {
    static getByEmail(email) {
        return SessionsDAO.getByEmail(email)
    }
    static createUser(data) {
        return SessionsDAO.createUser(data)
    }
    static updatePassword(email, hashedPassword) {
        return SessionsDAO.updatePassword(email, hashedPassword)
    }
    static updateUser(id, data) {
        return SessionsDAO.updateUser(id, data)
    }
}

