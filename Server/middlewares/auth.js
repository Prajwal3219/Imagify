import jwt from 'jsonwebtoken';
// const userAuth = async(req,res,next)=>{
    
//    const {token} = req.headers;

//    if(!token){
//     return res.json({success:false , message:'Not Authorized  Login Again'});
//    }

//    try {
//     const tokenDecode = jwt.verify(token,process.env.JWT_SECRET);

//     if(tokenDecode.id){
//         req.body.userId = tokenDecode.id;
//     }
//     else{
//         return res.json({success:false, message:'Not Authorized. incorrect Login again'})
//     }
//     next();
    
//    } catch (error) {

//     return res.json({success: false, message:error.message});
    
//    }
// }




const userAuth = async (req, res, next) => {
  try {
    const token = req.headers.token || req.headers.authorization;
    if (!token) {
      return res.status(401).json({ success: false, message: 'Not Authorized - Login Again' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded.id) {
      return res.status(401).json({ success: false, message: 'Invalid Token' });
    }

    req.userId = decoded.id; // 🔹 use req.userId instead of req.body.userId
    next();
  } catch (error) {
    console.log("Auth error:", error.message);
    return res.status(401).json({ success: false, message: 'Invalid or Expired Token' });
  }
};


export default userAuth