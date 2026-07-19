import jwt from 'jsonwebtoken';
export const verifyToken=async(req,res,next)=>{
    const token=req.headers?.authorization?.split(' ')?.[1];
    const secret=process.env?.SECRET;
    jwt.verify(token,`${secret}`,(error,decode)=>{
        if(error)
        {
         return   res.json({
                success:false,
                code:400,
                message:'invalid token',
                error:true
            });
            console.log(error);
            
        }
        req.user=decode;
        next();
    })
}