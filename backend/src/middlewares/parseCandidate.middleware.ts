import { Request, Response, NextFunction } from 'express';

/**
 * Middleware para parsear candidateData de multipart/form-data
 * Los datos vienen como string en req.body.candidateData
 * Este middleware los parsea y los coloca directamente en req.body
 * para que express-validator pueda validarlos
 */
export const parseCandidateData = (req: Request, res: Response, next: NextFunction) => {
  try {
    if (req.body.candidateData) {
      const candidateData = JSON.parse(req.body.candidateData);

      // Colocar los datos parseados directamente en req.body
      req.body = {
        ...req.body,
        ...candidateData
      };
    }
    next();
  } catch (error) {
    res.status(400).json({
      success: false,
      message: 'Error al procesar los datos del candidato. Formato JSON inválido.'
    });
  }
};
