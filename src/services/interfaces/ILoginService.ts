import { LoginRequestDTO, LoginResponseDTO } from "../../dtos/LoginDTO";

export interface ILoginService{
    login(dto: LoginRequestDTO): Promise<LoginResponseDTO>;
}