import { UserModel } from "../models/user.model.js";

class SessionsDAO {
    static async getByEmail(email) {
        return await UserModel.findOne({ email });
    }

    static async createUser(data) {
        return await UserModel.create(data);
    }

    static async updatePassword(email, hashedPassword) {
        return await UserModel.findOneAndUpdate(
            { email },
            { password: hashedPassword },
            { new: true }
        )
    }
    static async updateUser(id, data) {
        return await UserModel.findByIdAndUpdate(id, data, { new: true })
    }
}

export default SessionsDAO
