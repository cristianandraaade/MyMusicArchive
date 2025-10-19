import { Users} from '../Lib/Database/Prisma.js';
import type {Users as UserToCreate } from '../Types/Users.js'

class UsersRepository {

    public exist = async(email: string): Promise<number> => {
        return await Users.count({
            where : { email : email},
        });
    }

    public create = async(userData : UserToCreate): Promise<number> =>{
        const user = await Users.create({
            data :userData,
            select : {id : true}
        })
        return user.id;
    }

}
export default UsersRepository;
