export async function registerController(req,res,next){
          
      try {
         
        res.status(201).json({message:"user registered successfully"})
      } catch (error) {
          next(error)
      }
  
}

export async function loginController(req,res,next) {
      try {
            console.log(user)
      } catch (error) {
          error.status = 404
          next(error)
      }
}