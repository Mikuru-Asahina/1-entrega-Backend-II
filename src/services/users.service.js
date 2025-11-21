import UsersRepository from "../repositories/user.repository.js"
import UserDTO from "../dto/user.dto.js"

class UsersService {
    static async getUsers() {
        return await UsersRepository.getUsers();
    }
    static async getUserById(id) {
        return await UsersRepository.getUserById(id);
    }
    static async createUser(data) {
        const dto = new UserDTO(data);
        return await UsersRepository.createUser(dto);
    }
}

export default UsersService
