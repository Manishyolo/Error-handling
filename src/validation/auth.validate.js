import { body,validationResult } from "express-validator";

const validate = (req,res,next)=>{
        
        const errors = validationResult(req);

        if(errors.isEmpty()){
            return next()
        }
        
        res.status(400).json({errors:errors.array()});
}


export const registerValidate = [
    body('username').isString().withMessage("username must be a string"),
    body('email').isEmail().withMessage('email should be a valid email address'),
    body('password').isLength({min:3,max:8}).withMessage("password should be greater than 3 charcters or less than 9 characters"),
    validate
]