import { Request, Response } from 'express';
import prisma from '../index';
import { CreateCandidateDTO } from '../types/candidate.types';

export class CandidateController {
  async createCandidate(req: Request, res: Response) {
    try {
      // Los datos ya fueron parseados por el middleware parseCandidateData
      const candidateData: CreateCandidateDTO = req.body;
      const cvFile = req.file;

      // Verificar si el email ya existe
      const existingCandidate = await prisma.candidate.findUnique({
        where: { email: candidateData.email }
      });

      if (existingCandidate) {
        return res.status(409).json({
          success: false,
          message: 'Ya existe un candidato registrado con este email'
        });
      }

      // Crear el candidato con sus relaciones
      const candidate = await prisma.candidate.create({
        data: {
          firstName: candidateData.firstName,
          lastName: candidateData.lastName,
          email: candidateData.email,
          phone: candidateData.phone,
          address: candidateData.address,
          cvPath: cvFile ? cvFile.path : null,
          educations: {
            create: candidateData.educations.map(edu => ({
              institution: edu.institution,
              degree: edu.degree,
              fieldOfStudy: edu.fieldOfStudy,
              startDate: new Date(edu.startDate),
              endDate: edu.endDate ? new Date(edu.endDate) : null
            }))
          },
          workExperiences: {
            create: candidateData.workExperiences.map(exp => ({
              company: exp.company,
              position: exp.position,
              description: exp.description,
              startDate: new Date(exp.startDate),
              endDate: exp.endDate ? new Date(exp.endDate) : null,
              isCurrent: exp.isCurrent || false
            }))
          }
        },
        include: {
          educations: true,
          workExperiences: true
        }
      });

      res.status(201).json({
        success: true,
        message: 'Candidato creado exitosamente',
        candidate
      });
    } catch (error: any) {
      console.error('Error al crear candidato:', error);
      res.status(500).json({
        success: false,
        message: 'Ocurrió un error al crear el candidato',
        error: error.message
      });
    }
  }

  async getAllCandidates(req: Request, res: Response) {
    try {
      const candidates = await prisma.candidate.findMany({
        include: {
          educations: true,
          workExperiences: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      });

      res.status(200).json({
        success: true,
        candidates
      });
    } catch (error: any) {
      console.error('Error al obtener candidatos:', error);
      res.status(500).json({
        success: false,
        message: 'Ocurrió un error al obtener los candidatos',
        error: error.message
      });
    }
  }

  async getCandidateById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const candidate = await prisma.candidate.findUnique({
        where: { id },
        include: {
          educations: true,
          workExperiences: true
        }
      });

      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidato no encontrado'
        });
      }

      res.status(200).json({
        success: true,
        candidate
      });
    } catch (error: any) {
      console.error('Error al obtener candidato:', error);
      res.status(500).json({
        success: false,
        message: 'Ocurrió un error al obtener el candidato',
        error: error.message
      });
    }
  }

  async deleteCandidateById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const candidate = await prisma.candidate.findUnique({
        where: { id }
      });

      if (!candidate) {
        return res.status(404).json({
          success: false,
          message: 'Candidato no encontrado'
        });
      }

      await prisma.candidate.delete({
        where: { id }
      });

      res.status(200).json({
        success: true,
        message: 'Candidato eliminado exitosamente'
      });
    } catch (error: any) {
      console.error('Error al eliminar candidato:', error);
      res.status(500).json({
        success: false,
        message: 'Ocurrió un error al eliminar el candidato',
        error: error.message
      });
    }
  }
}
