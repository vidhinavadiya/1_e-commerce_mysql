var express = require('express');
var router = express.Router();
const UserController = require('../controllers/user.controller');
const AuthMiddleware = require('../middlewares/auth.middleware');
// /* GET users listing. */
// router.get('/', function(req, res, next) {
//   res.send('respond with a resource');
// });

// router.post('/register', function(req, res) {
//     res.send('Hello user');
// });
router.post(
    '/register', 
    UserController.register
);
router.post(
    '/login', 
    UserController.login
);
router.get(
    '/users', 
    AuthMiddleware(['admin']), 
    UserController.getUsers
);
router.get(
    '/users/:id', 
    AuthMiddleware(['admin']), 
    UserController.getUserById
);
router.put(
    '/update-user/:id', 
    AuthMiddleware(['user','admin']), 
    UserController.update
);
router.delete(
    '/delete-user/:id', 
    AuthMiddleware(['admin']), 
    UserController.delete
);
// app.get('/profile',
//     AuthMiddleware.jwtAuthMiddleware, //middleware function hai jo controller se pehle execute hota hai
//     (req, res) => {
//         res.json({ user: req.user });
//     }
// );

module.exports = router;














// Request
//    ↓
// jwtAuthMiddleware  ← (token check yahan hota hai)
//    ↓ (agar token valid)
// Controller function
