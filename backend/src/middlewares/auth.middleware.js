const jwt = require('jsonwebtoken');

const AuthMiddleware = (roles = []) => { //static method jo role accept kare
    return (req, res, next) => { //function return
        const authHeader = req.headers.authorization; //request ke hearder se authorization value le rahe hai
        if (!authHeader) { //authorization header nahi mila to yee error msg print hoga
            return res.status(401).json({ 
                success: false, 
                error: 'Authorization header missing' 
            });
        }
        const token = authHeader.split(' ')[1];  //token value
        if (!token) {  //token empty hao tab yee error throw hogi
            return res.status(401).json({ 
                success: false, 
                error: 'Token missing' 
            });
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);  //verify karne ke liye ki token valid hai ki nahi check karta hai
            req.user = decoded;  //decoded user data ko request ke andar store kar deta hai
            //role check
            if (roles.length && !roles.includes(decoded.role)) {
                return res.status(403).json({ 
                    success: false, 
                    error: 'access denied'
                });
            }
            next(); //middleware success , request ko next middleware ya controller tak bhej deta hai
        } catch (error) {
            console.error(error);
            return res.status(401).json({ 
                success: false, 
                error: 'Invalid or expired token' 
            });
        }
    }
}

module.exports = AuthMiddleware;
