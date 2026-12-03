import type IUser = require("../model/User");
import type IUserDocument = require("../model/User");
import User = require("../model/User")

export interface IUserRepository{
    findByEmail(email: string): Promise<IUser | null>
}

export class UserRepository implements IUserRepository{
    async findByEmail(email: string): Promise<IUser | null> {
        const user = await User.UserModel.findOne({email:email.toLowerCase()})
        return user ? this.toModel(user) : null; 
    }

    private toModel(user: IUserDocument): IUser{
        return {
            id: user._id,
            email: user.email,
            passwordHash: user.passwordHash,
            createdAt: user.createdAt
        }
    }
}