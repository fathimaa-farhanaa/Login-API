import { Request, Response, NextFunction } from "express";
import type { ILoginService } from "../services/LoginService";

export class LoginController {
  constructor(private readonly loginService: ILoginService) {}

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.loginService.login({
        email: req.body.email,
        password: req.body.password
      });
      res.status(200).json(result);
    } catch (err) {
      next(err);
    }
  };
}