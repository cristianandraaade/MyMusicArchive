import z from "zod";
import UsersRepository from "../Repository/UsersRepository.js";
import { hash, compare } from 'bcrypt';
import type { Users } from '../Types/Users.js'

class UsersService {

    private repository: UsersRepository;

    constructor() {
        this.repository = new UsersRepository();
    }

    public canCreateUser = async (userData: Users): Promise<boolean> => {
        const validations = z.object({
            username: z.string().min(1),
            email: z.email(),
            password: z.string().min(8)
        })
        return validations.safeParse(userData).success;
    }

    public userAlreadyExist = async (email: string): Promise<boolean> => {
        const exist = await this.repository.exist(email);
        return exist > 0;
    }

    public create = async(userData: Users): Promise<number> =>{
        userData.password = await hash(userData.password, 12)
        return await this.repository.create(userData);
    }

}
export default UsersService;