const { Router } = require("express")
const authController = require("../controllers/auth.controller")
const authRouter = Router()
const authMiddleware = require("../middlewares/auth.middleware")


/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @access public
 */

authRouter.post("/register", authController.registerUserController)

/**
 * @route POST /api/auth/login
 * @description login user with email and password
 * @access public
 */

authRouter.post("/login", authController.loginUserController)

/**
 * @route GET /api/auth/Logout
 * @description clear token from user create and add the token im the blacklidy
 * @access public
 */

authRouter.get("/logout", authController.logoutUserController)

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

module.exports = authRouter

