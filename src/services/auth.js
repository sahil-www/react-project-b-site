import conf from "../conf/conf";
import {Client, Account, ID} from "appwrite";

class AuthService {
    client = new Client();
    account;

    constructor(){
        this.client
            .setProject(conf.appwrite.projectId)
            .setEndpoint(conf.appwrite.endpoint)
        this.account = new Account(this.client)
    }

    async createAccount({email, password, name}){
        try{
            const userAccount = await this.account.create({
                userId: ID.unique,
                email: email,
                password: password,
                name: name
            })
            if (userAccount)
                // Login
                this.createAccountSession({email, password})
            else
                return userAccount
        }
        catch(e){
            console.log(`Error :: Create Account :: ${e}`);
        }
    }

    async createAccountSession({email, password}){
        try{
            return await this.account.createEmailPasswordSession({
                email,
                password
            })
        }
        catch(e){
            console.log(`Error :: createAccountSession :: `, e)
            return false;
        }
    }

    async getCurrentUser(){
        try {
            return await this.account.get();
        } catch (error) {
            console.log("getCurrentUser :: error ::", error)
        }
        return null
    }

    async logOut(sessionId){
        try {
            await this.account.deleteSession({sessionId})
        } catch (error) {
            console.log("LOGOUT::", error)
        }
    }
}

const authService = new AuthService();
export default authService;