// Fichier: src/routes/auth.routes.ts
import { Router } from 'express';
import { /*register,*/ login, verifyToken } from '../controllers/auth.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();
// router.post('/register', register);
router.post('/login', login);
router.get("/test", (req, res) => {
  res.send("Register route is alive!");
});
router.get('/verify', authenticateToken, verifyToken);

export default router;
