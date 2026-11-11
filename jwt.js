const jwt=require("jsonwebtoken")

const jwtAuthMiddleware=(req, res, next)=>{

    //first check request headers has automation or not
    const authorization=req.headers.authorization;
    if(!authorization) return res.status(401).json({error: "token not found!"})

    //extract the jwt token from the request headers
    const token=req.headers.authorization.split(" ")[1];
    if(!token) return res.status(400).json({message: "unauthorised"});
    
    try{
        //verify the jwt token
        const decoded_payload=jwt.verify(token, process.env.JWT_SECRET_KEY);

        //attach user information to the request object
        req.user_payload=decoded_payload;
        next();
    }catch(e){
        console.log("error : ", e);
        res.status(401).json({message: "invalid token"})
    }
}

//function to generate token
const generateToken=(userData)=>{
    //generate a new jwt token using user data
    return jwt.sign(userData, process.env.JWT_SECRET_KEY, {expiresIn: 24*60*60});
}

module.exports={jwtAuthMiddleware, generateToken};