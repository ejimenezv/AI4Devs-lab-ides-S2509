# CLAUDE.md - Contexto del Proyecto LTI

## Descripción del Proyecto

LTI (Sistema de Seguimiento de Talento) es una aplicación ATS (Applicant Tracking System) diseñada para que reclutadores puedan gestionar candidatos y procesos de selección de manera eficiente.

## Stack Tecnológico

### Backend
- **Runtime**: Node.js con TypeScript
- **Framework**: Express.js
- **ORM**: Prisma Client
- **Base de Datos**: PostgreSQL (ejecutándose en Docker)
- **Puerto**: 3010

### Frontend
- **Framework**: React 18 con TypeScript
- **Bundler**: Create React App
- **Puerto**: 3000

### Infraestructura
- **Docker**: PostgreSQL containerizado
- **Base de Datos**:
  - Host: localhost:5432
  - Database: LTIdb
  - User: LTIdbUser
  - Password: D1ymf8wyQEGthFR1E9xhCq

## Estructura del Proyecto

```
AI4Devs-lab-ides-S2509/
├── backend/
│   ├── src/
│   │   ├── index.ts          # Entry point del servidor Express
│   │   └── tests/
│   │       └── app.test.ts
│   ├── prisma/
│   │   └── schema.prisma     # Schema de base de datos
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx           # Componente principal
│   │   ├── index.tsx         # Entry point de React
│   │   └── tests/
│   ├── public/
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Estado Actual del Proyecto

### Backend
- Servidor Express básico configurado en el puerto 3010
- Prisma Client inicializado con modelo User de ejemplo
- Endpoint raíz (`/`) respondiendo "Hola LTI!"
- Middleware de manejo de errores implementado
- Sin endpoints de API funcionales aún

### Frontend
- Aplicación React básica de Create React App
- Sin componentes personalizados implementados
- Interfaz de usuario vacía (plantilla por defecto de React)

### Base de Datos
- PostgreSQL corriendo en Docker
- Schema de Prisma con modelo User de ejemplo (no utilizado)
- Sin modelos de dominio implementados (Candidate, Application, etc.)

## Historia de Usuario Actual

**Título**: Añadir Candidato al Sistema

**Como** reclutador,
**Quiero** tener la capacidad de añadir nuevos candidatos al sistema ATS,
**Para** poder gestionar sus datos y procesos de selección de manera eficiente.

### Criterios de Aceptación

1. **Acceso a la función**: Botón/enlace visible en el dashboard para añadir candidato
2. **Formulario de registro** con campos obligatorios:
   - Nombre
   - Apellido
   - Correo electrónico
   - Teléfono
   - Dirección
   - Educación
   - Experiencia laboral
3. **Validación de datos**:
   - Email con formato válido
   - Campos obligatorios no vacíos
4. **Carga de documentos**: CV en formato PDF o DOCX
5. **Confirmación de registro**: Mensaje de éxito tras añadir candidato
6. **Manejo de errores**: Mensajes informativos en caso de fallos
7. **Compatibilidad y accesibilidad**: Usable en distintos dispositivos y navegadores

## Tareas Técnicas Principales

1. **Implementar la interfaz de usuario** para el formulario de registro de candidatos
2. **Desarrollar el backend** encargado de procesar y almacenar la información
3. **Configurar la base de datos** con modelos, entidades y migraciones

## Convenciones de Código

### Backend
- TypeScript estricto
- Importaciones de Express usando destructuring
- Prisma Client como singleton
- Variables de entorno con dotenv

### Frontend
- Componentes funcionales con TypeScript
- Hooks de React
- CSS Modules o styled-components (a definir)

## Comandos Útiles

### Backend
```bash
cd backend
npm install          # Instalar dependencias
npm run build        # Compilar TypeScript
npm run dev          # Modo desarrollo
npx prisma migrate dev  # Ejecutar migraciones
npx prisma studio    # Interfaz visual de BD
```

### Frontend
```bash
cd frontend
npm install          # Instalar dependencias
npm start            # Servidor de desarrollo
npm run build        # Build de producción
npm test             # Ejecutar tests
```

### Docker
```bash
docker-compose up -d    # Levantar PostgreSQL
docker-compose down     # Detener contenedores
```

## Próximos Pasos

1. Diseñar y crear el modelo de datos `Candidate` en Prisma
2. Implementar endpoints REST para gestión de candidatos
3. Crear componentes de UI para formulario de candidatos
4. Integrar upload de archivos (multer en backend)
5. Implementar validaciones en ambos lados (frontend y backend)
6. Agregar tests unitarios e integración

## Notas para la IA

- Este es un proyecto académico para aprender desarrollo asistido por IA
- Se espera documentación de prompts en `prompts-iniciales.md`
- Se requiere reflexión sobre el proceso en `ai-thinking-log.md`
- El código debe ser funcional, limpio y bien documentado
- Priorizar buenas prácticas y patrones de diseño
