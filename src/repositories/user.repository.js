import UsersDAO from "../dao/user.dao.js";

class UsersRepository {
    static getUsers() {
        return UsersDAO.getUsers();
    }
    static getUserById(id) {
        return UsersDAO.getUserById(id);
    }
    static createUser(data) {
        return UsersDAO.createUser(data);
    }
}

export default UsersRepository
