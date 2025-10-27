import { body, validationResult } from 'express-validator';
import { Request, Response, NextFunction } from 'express';

export const candidateValidationRules = [
  body('firstName')
    .trim()
    .notEmpty()
    .withMessage('El nombre es obligatorio')
    .isLength({ min: 2, max: 100 })
    .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

  body('lastName')
    .trim()
    .notEmpty()
    .withMessage('El apellido es obligatorio')
    .isLength({ min: 2, max: 100 })
    .withMessage('El apellido debe tener entre 2 y 100 caracteres'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('El email es obligatorio')
    .isEmail()
    .withMessage('Debe proporcionar un email válido')
    .normalizeEmail(),

  body('phone')
    .trim()
    .notEmpty()
    .withMessage('El teléfono es obligatorio')
    .matches(/^[+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,9}$/)
    .withMessage('El teléfono debe tener un formato válido'),

  body('address')
    .trim()
    .notEmpty()
    .withMessage('La dirección es obligatoria')
    .isLength({ min: 5, max: 500 })
    .withMessage('La dirección debe tener entre 5 y 500 caracteres'),

  body('educations')
    .isArray({ min: 1 })
    .withMessage('Debe proporcionar al menos una educación'),

  body('educations.*.institution')
    .trim()
    .notEmpty()
    .withMessage('La institución es obligatoria'),

  body('educations.*.degree')
    .trim()
    .notEmpty()
    .withMessage('El título/grado es obligatorio'),

  body('educations.*.fieldOfStudy')
    .trim()
    .notEmpty()
    .withMessage('El campo de estudio es obligatorio'),

  body('educations.*.startDate')
    .notEmpty()
    .withMessage('La fecha de inicio es obligatoria')
    .isISO8601()
    .withMessage('La fecha de inicio debe tener un formato válido'),

  body('educations.*.endDate')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('La fecha de fin debe tener un formato válido'),

  body('workExperiences')
    .isArray({ min: 1 })
    .withMessage('Debe proporcionar al menos una experiencia laboral'),

  body('workExperiences.*.company')
    .trim()
    .notEmpty()
    .withMessage('La empresa es obligatoria'),

  body('workExperiences.*.position')
    .trim()
    .notEmpty()
    .withMessage('El cargo es obligatorio'),

  body('workExperiences.*.description')
    .trim()
    .notEmpty()
    .withMessage('La descripción es obligatoria'),

  body('workExperiences.*.startDate')
    .notEmpty()
    .withMessage('La fecha de inicio es obligatoria')
    .isISO8601()
    .withMessage('La fecha de inicio debe tener un formato válido'),

  body('workExperiences.*.endDate')
    .optional({ nullable: true })
    .isISO8601()
    .withMessage('La fecha de fin debe tener un formato válido'),

  body('workExperiences.*.isCurrent')
    .optional()
    .isBoolean()
    .withMessage('El campo isCurrent debe ser booleano'),
];

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }))
    });
  }
  next();
};
