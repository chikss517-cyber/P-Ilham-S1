export const Iuser = async (req, res, next) => {
    const userRole = req.user.role; 
    if (userRole !== 'Iuser') {
        next();
    } else {
        res.json({
            success: false,
            auth: false,
            message: "You are not user"
        })
    }
}

export const Isadmin = async (req, res, next) => {
    const userRole = req.user.role; 
    if (userRole === 'admin') {
        next();
    } else {
        res.json({
            success: false,
            auth: false,
            message: "You are not admin"
        })
    }   
}