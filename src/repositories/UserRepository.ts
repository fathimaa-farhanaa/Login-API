import { IUser, IUserDocument } from "../model/interfaces/User";
import { UserModel } from "../model/User";
import { IUserRepository } from "./interfaces/IUserRepository";

export class UserRepository implements IUserRepository{
    async findByEmail(email: string): Promise<IUser | null> {
        const user = await UserModel.findOne({email:email.toLowerCase()})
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