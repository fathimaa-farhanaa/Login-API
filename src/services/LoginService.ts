import type LoginRequestDTO = require("../dtos/LoginDTO");
import type LoginResponseDTO = require("../dtos/LoginDTO");
import type UserRepository = require("../repositories/UserRepository");
import NotFoundError = require("../utils/error");
import UnauthorizedError = require("../utils/error");
import error = require("../utils/error");
import type ITokenService = require("../utils/security");
import type security = require("../utils/security");

export interface ILoginService{
    login(dto: LoginRequestDTO): Promise<LoginResponseDTO>;
}

export class LoginService implements ILoginService{
    constructor(
        private userRepository: UserRepository.IUserRepository,
        private passwordHasher: security.IPasswordHasher,
        private tokenService: ITokenService
    ){}

    async login(dto: LoginRequestDTO): Promise<LoginResponseDTO>{
        const trimmedEmail = dto.email.trim().toLowerCase()

        if(!trimmedEmail || !dto.password){
            throw new error.BadRequestError("Invalid credentials")
        }

        let user = await this.userRepository.findByEmail(trimmedEmail)

        if(!user){
            throw new NotFoundError("User not found")
        }

        if(!this.passwordHasher.compare(dto.password, user.passwordHash)){
            throw new UnauthorizedError("Invalid password")
        }

        const token = this.tokenService.generateToken({
            id: user.id, email: user.email
        })

        return {
            email: user.email, token
        }
    }
}