import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";

const authService =
  new AuthService();

export class AuthController {

  async register(
    req: Request,
    res: Response
  ) {

    try {

      const { email, password } =
        req.body;

      const result =
        await authService.register(
          email,
          password
        );

      return res.status(201)
      .json(result);

    } catch(error:any) {

      return res.status(500)
      .json({
        message:error.message
      });

    }

  }

  async login(
    req: Request,
    res: Response
  ) {

    try {

      const { email, password } =
        req.body;

      const token =
        await authService.login(
          email,
          password
        );

      return res.json({
        token
      });

    } catch(error:any){

      return res.status(401)
      .json({
        message:error.message
      });

    }

  }

}