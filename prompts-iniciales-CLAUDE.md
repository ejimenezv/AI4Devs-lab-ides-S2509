# Prompts Utilizados - Proyecto LTI

## Prompt Inicial Principal

```
Como Sr Software Engineer con más de 10 años de experiencia desarrollando aplicaciones con React, NodeJS y PostgreSQL, me ayudarás a resolver la siguiente actividad.

Como contexto, considera que estoy en un curso de desarrollo de software potenciado por IA, y esta primera actividad deberá reflejar los conocimientos que hemos adquirido a la fecha. Ya he clonado el proyecto y he logrado correr el back end, back end y levantado la base de datos.

El resultado esperado es un software funcional donde se ha implementado la historia de usuario indicada, así como los archivos ai-thinking-log.md y prompts-iniciales.md que ya he creado en el proyecto.

Analiza la actividad y genera un checklist de accionables para llevar a cabo el proyecto. Incluye: Estudiar y entender la estructura del proyecto, general el archivo CLAUDE.md, estudiar la historia de usuario y los criterios de aceptación, diseñar una solución que cumpla con lo solicitado, proponer tecnologías o frameworks a implementar, definir los tickets de trabajo para segmentar las tareas, trabajar en cada ticket de manera individual, probar que cada implementación funcione correctamente, finalmente realizar pruebas integradas y corregir errores de existir. Ten la libertad de proponer un checklist más refinado, modifícalo si lo ves necesario.

[ACTIVIDAD COMPLETA DEL LABORATORIO]
```

## Prompts Implícitos Durante el Desarrollo

### 1. Análisis de Proyecto
Los primeros prompts fueron implícitos a través de la lectura de archivos y análisis del código existente:
- Lectura de README.md para entender la estructura
- Lectura de schema.prisma para entender el modelo de datos actual
- Revisión de docker-compose.yml para configuración de BD
- Análisis de backend/src/index.ts y frontend/src/App.tsx

### 2. Diseño del Modelo de Datos
**Prompt implícito**: "Diseñar el modelo de datos para candidatos según los criterios de aceptación"

**Resultado**: Creación del schema de Prisma con tres modelos principales:
- `Candidate`: Información personal del candidato
- `Education`: Historial educativo (relación 1:N)
- `WorkExperience`: Experiencia laboral (relación 1:N)

**Decisiones técnicas**:
- UUID como ID para mejor escalabilidad
- Relaciones con `onDelete: Cascade` para integridad referencial
- Índices en campos frecuentemente consultados (`email`, `candidateId`)
- Timestamps automáticos (`createdAt`, `updatedAt`)

### 3. Implementación del Backend

**Prompt implícito**: "Implementar API REST completa con validaciones y manejo de archivos"

**Componentes creados**:
- **Types** (`candidate.types.ts`): DTOs e interfaces TypeScript
- **Middlewares** (`upload.middleware.ts`): Multer para carga de archivos con validaciones
- **Validators** (`candidate.validator.ts`): Express-validator con reglas exhaustivas
- **Controllers** (`candidate.controller.ts`): Lógica de negocio para CRUD
- **Routes** (`candidate.routes.ts`): Definición de endpoints

**Endpoints implementados**:
- `POST /api/candidates` - Crear candidato con CV
- `GET /api/candidates` - Listar todos los candidatos
- `GET /api/candidates/:id` - Obtener candidato específico
- `DELETE /api/candidates/:id` - Eliminar candidato

**Validaciones implementadas**:
- Email: formato válido y único
- Teléfono: formato internacional
- Archivos: solo PDF/DOC/DOCX, máximo 5MB
- Campos obligatorios: nombre, apellido, email, teléfono, dirección
- Arrays: al menos 1 educación y 1 experiencia laboral

### 4. Implementación del Frontend

**Prompt implícito**: "Crear interfaz de usuario completa con React, Material-UI y validaciones"

**Componentes creados**:
- **CandidateForm.tsx**: Formulario principal con react-hook-form
- **CandidateList.tsx**: Lista de candidatos en tabla
- **App.tsx**: Navegación con tabs entre formulario y lista

**Características implementadas**:
- Formularios dinámicos: agregar/eliminar educaciones y experiencias
- Validación en tiempo real con react-hook-form
- Upload de archivos con preview del nombre
- Mensajes de éxito y error con Material-UI Alerts
- Loading states durante peticiones
- Diseño responsive con Material-UI Grid
- Tema personalizado con ThemeProvider

### 5. Integración y Servicios

**Prompt implícito**: "Crear servicio de API con axios para comunicación frontend-backend"

**Servicio creado** (`candidateService.ts`):
- Configuración de axios con base URL
- Manejo de FormData para multipart/form-data
- Métodos async/await para todas las operaciones
- Tipado fuerte con TypeScript

### 6. Resolución de Problemas

**Problema 1**: Error de permisos al generar Prisma Client en Windows
- **Solución**: Continuar con el desarrollo, la migración se aplicó correctamente

**Problema 2**: Incompatibilidad con MUI v7 (Grid API cambió)
- **Prompt de solución**: "Downgrade MUI a v6 para compatibilidad con sintaxis existente"
- **Resultado**: `npm install @mui/material@^6.0.0 @mui/icons-material@^6.0.0`

**Problema 3**: TypeScript warnings en variables no usadas
- **Solución**: Prefijo con underscore (_req, _next) para parámetros no utilizados

## Tecnologías y Dependencias Instaladas

### Backend
```bash
npm install multer cors express-validator @types/multer @types/cors
```

### Frontend
```bash
npm install axios @mui/material @mui/icons-material @emotion/react @emotion/styled react-hook-form
npm install @mui/material@^6.0.0 @mui/icons-material@^6.0.0  # Downgrade por compatibilidad
```

## Comandos Ejecutados

### Base de Datos
```bash
cd backend
npx prisma migrate dev --name add_candidate_model
npx prisma generate
```

### Compilación
```bash
# Backend
cd backend && npm run build

# Frontend
cd frontend && npm run build
```

## Estrategia de Prompting Utilizada

1. **Prompt inicial estructurado**: Establecí contexto (Sr Engineer, curso, objetivos)
2. **Delegación progresiva**: Claude analizó el proyecto y propuso un plan detallado
3. **Ejecución autónoma**: Claude ejecutó las tareas sin necesidad de confirmaciones constantes
4. **Manejo proactivo de errores**: Claude detectó y resolvió problemas sin intervención
5. **Documentación continua**: Creación de CLAUDE.md, TICKETS.md y este archivo

## Aprendizajes Clave

1. **Contexto es crucial**: Proporcionar rol, experiencia y objetivo ayuda a la IA a tomar mejores decisiones
2. **Checklis detallados**: Pedir un plan estructurado antes de implementar mejora la organización
3. **Iteración sobre planificación**: Claude refinó el checklist original para mayor granularidad
4. **Autonomía balanceada**: Delegar tareas completas pero mantener supervisión estratégica
5. **Documentación como prompt**: Los archivos CLAUDE.md y TICKETS.md sirven como contexto permanente

## Mejoras Futuras Identificadas

1. Implementar tests unitarios con Jest
2. Agregar validación de fechas (fin > inicio)
3. Implementar paginación en lista de candidatos
4. Agregar filtros y búsqueda
5. Implementar autenticación y autorización
6. Agregar visualización/descarga de CVs
7. Implementar edición de candidatos existentes
8. Agregar confirmaciones antes de eliminar
