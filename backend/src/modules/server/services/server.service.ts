import { pool } from "../../../config/database";

export class ServerService {

  async getAll() {

    const result =
      await pool.query(
        `
        SELECT *
        FROM servers
        ORDER BY id
        `
      );

    return result.rows;
  }

  async create(
    hostname: string,
    ip_address: string,
    environment: string
  ) {

    const result =
      await pool.query(
        `
        INSERT INTO servers
        (
          hostname,
          ip_address,
          environment
        )
        VALUES ($1,$2,$3)
        RETURNING *
        `,
        [
          hostname,
          ip_address,
          environment
        ]
      );

    return result.rows[0];
  }

  async update(
    id: number,
    hostname: string,
    ip_address: string,
    environment: string
  ) {

    const result =
      await pool.query(
        `
        UPDATE servers
        SET
          hostname=$1,
          ip_address=$2,
          environment=$3
        WHERE id=$4
        RETURNING *
        `,
        [
          hostname,
          ip_address,
          environment,
          id
        ]
      );

    return result.rows[0];
  }

  async delete(id:number){

    await pool.query(
      `
      DELETE FROM servers
      WHERE id=$1
      `,
      [id]
    );

    return true;
  }

}