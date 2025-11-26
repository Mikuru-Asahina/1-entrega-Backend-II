import {UserModel} from "../models/user.model.js"

class UsersDAO {
  static async getUsers() {
    return await UserModel.find().lean();
  }
  static async getUserById(id) {
    const user = await UserModel.findById(id).lean();
    if (!user) throw new Error("User not found");
    return user;
  }
}

export default UsersDAO

