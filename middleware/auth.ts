import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, INTERNAL_SECRET } from '../config/vars.js';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: number;
  },
  chat_user?: {
    id: number;
    email: string;
  }
}


/**
 * Middleware to verify JWT tokens and protect routes.
 */
export const authenticateToken = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  const token = req.cookies?.session;

  if (!token) {
    return res.status(401).json({ message: 'Not authenticated' });
  }

  jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] }, (err, payload) => {
    if (err) {
      return res.status(401).json({ message: 'Session is invalid or expired' });
    }
    const { id, email, role } = payload as AuthenticatedRequest['user'] & jwt.JwtPayload;
    req.user = { id, email, role };
    next();
  });
};

export const authenticateChatToken = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const chat_token = req.cookies?.chatty_session;

  console.log("chat_token: ", chat_token);

  if (!chat_token) {
    res.status(401).json({ message: 'Not authenticated' });
    return;
  }

  jwt.verify(chat_token, INTERNAL_SECRET, { algorithms: ['HS256'] }, (chatErr, chatPayload) => {
    if (chatErr) {
      res.status(401).json({ message: 'Session is invalid or expired' });
      return;
    }
    const { id: chatId, email: chatEmail } = chatPayload as AuthenticatedRequest['chat_user'] & jwt.JwtPayload;
    req.chat_user = { id: chatId, email: chatEmail };
    next();
  });
};

/**
 * Middleware to restrict routes to admin users (role === 1).
 */
export const requireAdmin = (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  if (!req.user || req.user.role !== 1) {
    return res.status(403).json({ message: 'Access denied: Admin privileges required' });
  }
  next();
};
