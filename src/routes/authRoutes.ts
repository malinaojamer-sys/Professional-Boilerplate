import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { validate } from '../config/utils/middleware/validate';
import { loginSchema } from '../config/dto/auth.dto';
import { asyncHandler } from '../config/utils/asyncHandler';
import { authMiddleware } from '../config/utils/middleware/auth';

export const authRoutes = Router();


// POST /api/auth/login - Public endpoint
authRoutes.post(
   '/login',
   validate(loginSchema),
   asyncHandler(AuthController.login)
);


// GET /api/auth/me - Protected endpoint (requires token)
authRoutes.get(
   '/me',
   authMiddleware,
   asyncHandler(AuthController.getMe)
);
