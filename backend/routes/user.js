import express from 'express'
import {
  loginUser,
  logoutUser,
  myProfile,
  refreshAccessToken,
  registerUser,
  verifyOtp,
  verifyUser
} from '../controllers/user.js'
import { isAuth } from '../middlewares/isAuth.js'

const router = express.Router()

router.post('/register', registerUser)
router.post('/verify-account/:token', verifyUser)   
router.post('/verify-otp', verifyOtp)               

router.post('/login', loginUser)
router.post('/logout', isAuth, logoutUser)
router.get('/me', isAuth, myProfile)
router.post('/refresh', refreshAccessToken)

export default router
