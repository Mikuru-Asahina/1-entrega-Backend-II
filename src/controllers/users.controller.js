import UsersService from "../services/users.service.js";

class UsersController {
    static async getUsers(req, res) {
        try {
        const users = await UsersService.getUsers();
        res.json({ status: "success", payload: users });
        } catch (error) {
        res.status(500).json({ status: "error", message: error.message });
        }
    }
    static async getUserById(req, res) {
        try {
        const user = await UsersService.getUserById(req.params.uid);
        res.json({ status: "success", payload: user });
        } catch (error) {
        res.status(404).json({ status: "error", message: error.message });
        }
    }
    static async createUser(req, res) {
        try {
        const dto = req.body;
        const user = await UsersService.createUser(dto);
        res.status(201).json({ status: "success", payload: user });
        } catch (error) {
        res.status(400).json({ status: "error", message: error.message });
        }
    }
    }

export default UsersController

