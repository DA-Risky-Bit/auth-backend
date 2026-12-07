import { Request, Response, NextFunction } from 'express';
import * as codeService from '../service/code.js';

/**
<<<<<<< Updated upstream
 * Retrieves the lobby code
 */
export const getLobbyCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let code = await codeService.getLobbyCode();

    if (!code) {
      code = await codeService.regenerateLobbyCode();
    }

    return res.status(200).json(code);
  } catch (error) {
    return next(error);
  }
};


/**
 * Regenerate the Lobby Code
 */
export const regenerateLobbyCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let code = await codeService.regenerateLobbyCode();
    return res.status(200).json(code);
  } catch (error) {
||||||| Stash base
=======
 * Controller to fetch the current lobby code.
 */
export const getLobbyCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const code = await codeService.getCurrentCode();
    return res.status(200).json({ code });
  } catch (error: any) {
    return next(error);
  }
};

/**
 * Controller to regenerate and update the lobby code.
 */
export const updateLobbyCode = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const newCode = await codeService.regenerateLobbyCode();
    return res.status(200).json({
      message: 'Lobby code regenerated successfully',
      code: newCode
    });
  } catch (error: any) {
>>>>>>> Stashed changes
    return next(error);
  }
};
