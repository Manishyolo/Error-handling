import {configDotenv} from "dotenv"

configDotenv()
export function handleError(err,req,res,next){
     
    const respone = {
        message:err.message
    }

    if(process.env.NODE_ENVIROMENT === "devlopment"){
        respone.stack = err.stack
    }

    res.status(err.status).json(respone)
}