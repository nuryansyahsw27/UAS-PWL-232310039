import { Request, Response } from "express";
import { ServerService } from "../services/server.service";

const service =
  new ServerService();

export class ServerController {

  async getAll(
    req: Request,
    res: Response
  ) {

    const result =
      await service.getAll();

    res.json(result);
  }

  async create(
    req: Request,
    res: Response
  ) {

    const {
      hostname,
      ip_address,
      environment
    } = req.body;

    const result =
      await service.create(
        hostname,
        ip_address,
        environment
      );

    res.status(201)
    .json(result);
  }

  async update(
    req: Request,
    res: Response
  ) {

    const id =
      Number(req.params.id);

    const {
      hostname,
      ip_address,
      environment
    } = req.body;

    const result =
      await service.update(
        id,
        hostname,
        ip_address,
        environment
      );

    res.json(result);
  }

  async delete(
    req: Request,
    res: Response
  ) {

    const id =
      Number(req.params.id);

    await service.delete(id);

    res.json({
      message:
        "Server deleted"
    });
  }

}