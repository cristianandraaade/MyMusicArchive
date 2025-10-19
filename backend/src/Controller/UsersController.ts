import handleError from "../Lib/Error/Handle.js";
import AppError from "../Lib/Error/AppError.js";
import type { Request, Response } from "express";
import type {Users} from '../Types/Users.js'
import UsersService from "../Service/UsersService.js";
import { success } from "zod";

class UsersController {
    private service: UsersService;

    public constructor() {
        this.service = new UsersService();
    }

    public createUser = async (req: Request, res: Response): Promise<Response> => {
        try {
            const canCreateUser = await this.service.canCreateUser(req.body);
            if (canCreateUser == false) {
                return res.status(400).json({
                    success: false,
                    message: "Dados invalidos para Cadastro"
                });
            }
            const userData : Users = req.body;
            const userAlreadyExist = await this.service.userAlreadyExist(userData.email);
            if(userAlreadyExist == true){
                return res.status(409).json({
                    success: false,
                    message: "Email já cadastrado"
                });
            }
            await this.service.create(userData);
            return res.status(201).json({
                success: true,
                message: "Conta criada com sucesso"
            })

        }
        catch (err) {
            const error = handleError(err as Error);
            return res.status(error.statusCode).json(error.json);
        }
    }
}
export default UsersController;