import { Request, Response, NextFunction } from 'express';
import express from 'express';
import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import cors from 'cors';
import candidateRoutes from './routes/candidate.routes';

dotenv.config();
const prisma = new PrismaClient();

export const app = express();
export default prisma;

const port = 3010;

// Middlewares
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta uploads
app.use('/uploads', express.static('uploads'));

// Rutas
app.get('/', (_req, res) => {
  res.send('Hola LTI!');
});

app.use('/api/candidates', candidateRoutes);

// Middleware de manejo de errores de multer
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  if (err.name === 'MulterError') {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'El archivo es demasiado grande. El tamaño máximo es 5MB'
      });
    }
    return res.status(400).json({
      success: false,
      message: `Error al subir archivo: ${err.message}`
    });
  }

  if (err.message === 'Solo se permiten archivos PDF, DOC o DOCX') {
    return res.status(400).json({
      success: false,
      message: err.message
    });
  }

  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Ocurrió un error en el servidor'
  });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
