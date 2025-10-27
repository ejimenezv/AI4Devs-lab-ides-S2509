import { Router, Request, Response } from 'express';
import { CandidateController } from '../controllers/candidate.controller';
import { candidateValidationRules, validate } from '../validators/candidate.validator';
import { upload } from '../middlewares/upload.middleware';
import { parseCandidateData } from '../middlewares/parseCandidate.middleware';

const router = Router();
const candidateController = new CandidateController();

// Crear un nuevo candidato con validaciones y upload de archivo
router.post(
  '/',
  upload.single('cv'),
  parseCandidateData,  // Parsear candidateData antes de validar
  candidateValidationRules,
  validate,
  (req: Request, res: Response) => candidateController.createCandidate(req, res)
);

// Obtener todos los candidatos
router.get(
  '/',
  (req: Request, res: Response) => candidateController.getAllCandidates(req, res)
);

// Obtener un candidato por ID
router.get(
  '/:id',
  (req: Request, res: Response) => candidateController.getCandidateById(req, res)
);

// Eliminar un candidato por ID
router.delete(
  '/:id',
  (req: Request, res: Response) => candidateController.deleteCandidateById(req, res)
);

export default router;
