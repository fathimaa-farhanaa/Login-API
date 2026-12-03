import type { LoginRequestDTO, LoginResponseDTO } from "../dtos/LoginDTO";
import type { IUserRepository } from "../repositories/UserRepository";
import { BadRequestError, NotFoundError, UnauthorizedError } from "../utils/error";
import type { IPasswordHasher, ITokenService } from "../utils/security";

export interface ILoginService{
    login(dto: LoginRequestDTO): Promise<LoginResponseDTO>;
}

export class LoginService implements ILoginService{
    constructor(
        private userRepository: IUserRepository,
        private passwordHasher: IPasswordHasher,
        private tokenService: ITokenService
    ){}

    async login(dto: LoginRequestDTO): Promise<LoginResponseDTO>{
        const trimmedEmail = dto.email.trim().toLowerCase()

        if(!trimmedEmail || !dto.password){
            throw new BadRequestError("Invalid credentials")
        }

        let user = await this.userRepository.findByEmail(trimmedEmail)

        if(!user){
            throw new NotFoundError("User not found")
        }

        let isValidPassword = await this.passwordHasher.compare(dto.password, user.passwordHash)
        if(!isValidPassword){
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