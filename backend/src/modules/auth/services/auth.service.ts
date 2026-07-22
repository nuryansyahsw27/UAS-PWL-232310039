import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../../../config/database";

export class AuthService {

  async register(
    email: string,
    password: string
  ) {

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const result =
      await pool.query(
        `
        INSERT INTO users
        (email,password)

        VALUES($1,$2)

        RETURNING id,email
        `,
        [email, hashedPassword]
      );

    return result.rows[0];
  }

  async login(
    email: string,
    password: string
  ) {

    const result =
      await pool.query(
        `
        SELECT *
        FROM users
        WHERE email=$1
        `,
        [email]
      );

    if(result.rows.length === 0){
      throw new Error("User not found");
    }

    const user = result.rows[0];

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if(!validPassword){
      throw new Error("Invalid password");
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET as string,
      {
        expiresIn: "1d"
      }
    );

    return token;
  }
}