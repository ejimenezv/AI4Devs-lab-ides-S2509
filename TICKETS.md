# Tickets de Trabajo - Sistema de Añadir Candidatos

## Historia de Usuario

**Añadir Candidato al Sistema**

Como reclutador,
Quiero tener la capacidad de añadir nuevos candidatos al sistema ATS,
Para poder gestionar sus datos y procesos de selección de manera eficiente.

---

## TICKET #1: Base de Datos - Modelo de Candidatos

**Prioridad**: Alta
**Estimación**: 2-3 horas
**Dependencias**: Ninguna

### Descripción
Crear el modelo de datos para Candidatos en Prisma y ejecutar las migraciones necesarias en PostgreSQL.

### Tareas Técnicas
- [ ] Diseñar modelo `Candidate` en `schema.prisma` con todos los campos requeridos
- [ ] Crear modelo `Education` para almacenar información educativa (relación 1:N)
- [ ] Crear modelo `WorkExperience` para experiencia laboral (relación 1:N)
- [ ] Agregar campo para almacenar ruta/URL del CV
- [ ] Ejecutar migración de Prisma: `npx prisma migrate dev --name add_candidate_model`
- [ ] Generar Prisma Client: `npx prisma generate`
- [ ] Verificar modelos en Prisma Studio

### Campos del Modelo Candidate
```prisma
- id: String (UUID)
- firstName: String (obligatorio)
- lastName: String (obligatorio)
- email: String (único, obligatorio)
- phone: String (obligatorio)
- address: String (obligatorio)
- cvPath: String? (opcional, ruta del archivo)
- createdAt: DateTime
- updatedAt: DateTime
- educations: Education[] (relación)
- workExperiences: WorkExperience[] (relación)
```

### Criterios de Aceptación
- ✅ Modelo Candidate creado con todos los campos obligatorios
- ✅ Relaciones 1:N configuradas correctamente para Education y WorkExperience
- ✅ Migración ejecutada sin errores
- ✅ Prisma Client actualizado
- ✅ Modelos visibles en Prisma Studio

---

## TICKET #2: Backend - API REST para Candidatos

**Prioridad**: Alta
**Estimación**: 4-5 horas
**Dependencias**: TICKET #1

### Descripción
Desarrollar los endpoints del backend para crear, leer, actualizar y eliminar candidatos, incluyendo validaciones y manejo de carga de archivos.

### Tareas Técnicas
- [ ] Instalar dependencias: `express-validator`, `multer`, `cors`
- [ ] Configurar middleware CORS para permitir requests desde frontend
- [ ] Configurar multer para upload de archivos PDF/DOCX
- [ ] Crear carpeta `uploads/` para almacenar CVs
- [ ] Implementar endpoint `POST /api/candidates` para crear candidato
- [ ] Implementar endpoint `GET /api/candidates` para listar candidatos
- [ ] Implementar endpoint `GET /api/candidates/:id` para obtener un candidato
- [ ] Implementar validaciones con express-validator:
  - Email con formato válido
  - Campos obligatorios no vacíos
  - Teléfono con formato válido
- [ ] Implementar manejo de errores con mensajes descriptivos
- [ ] Crear tipos TypeScript para DTOs (Data Transfer Objects)
- [ ] Agregar logging de errores

### Endpoints a Implementar

#### POST /api/candidates
```typescript
Request Body:
{
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  address: string,
  educations: [{
    institution: string,
    degree: string,
    fieldOfStudy: string,
    startDate: date,
    endDate: date?
  }],
  workExperiences: [{
    company: string,
    position: string,
    description: string,
    startDate: date,
    endDate: date?
  }]
}
+ File upload (multipart/form-data): cv (PDF/DOCX)

Response: 201 Created
{
  id: string,
  message: "Candidato creado exitosamente",
  candidate: { ... }
}
```

#### GET /api/candidates
```typescript
Response: 200 OK
{
  candidates: [ ... ]
}
```

#### GET /api/candidates/:id
```typescript
Response: 200 OK
{
  candidate: { ... }
}
```

### Validaciones
- Email: formato válido usando regex
- Campos obligatorios: firstName, lastName, email, phone, address
- Archivo CV: solo PDF o DOCX, máximo 5MB
- Email único: verificar que no exista en BD

### Manejo de Errores
- 400: Validación fallida (datos inválidos)
- 404: Candidato no encontrado
- 409: Email duplicado
- 500: Error del servidor

### Criterios de Aceptación
- ✅ Todos los endpoints funcionan correctamente
- ✅ Validaciones implementadas y funcionando
- ✅ Archivos PDF/DOCX se suben correctamente
- ✅ Mensajes de error descriptivos y útiles
- ✅ CORS configurado para frontend
- ✅ Código TypeScript sin errores de tipos

---

## TICKET #3: Frontend - Formulario de Registro de Candidatos

**Prioridad**: Alta
**Estimación**: 5-6 horas
**Dependencias**: TICKET #2

### Descripción
Crear la interfaz de usuario completa para el formulario de registro de candidatos, con validaciones en tiempo real, carga de archivos y feedback visual.

### Tareas Técnicas
- [ ] Instalar dependencias: `axios`, `react-hook-form`, UI library (Material-UI/Ant Design)
- [ ] Crear componente `CandidateForm.tsx`
- [ ] Crear componente `CandidateList.tsx` para mostrar candidatos existentes
- [ ] Implementar formulario con todos los campos obligatorios
- [ ] Agregar sección dinámica para múltiples educaciones (botón "Agregar Educación")
- [ ] Agregar sección dinámica para múltiples experiencias laborales
- [ ] Implementar validaciones en tiempo real:
  - Email con formato válido
  - Campos obligatorios
  - Formato de teléfono
- [ ] Implementar drag-and-drop o botón para subir CV
- [ ] Mostrar preview del archivo seleccionado
- [ ] Validar tipo de archivo (solo PDF/DOCX) y tamaño (max 5MB)
- [ ] Implementar llamadas a API con axios
- [ ] Mostrar mensaje de éxito tras crear candidato
- [ ] Mostrar mensajes de error claros y específicos
- [ ] Agregar loading state durante submit
- [ ] Resetear formulario tras éxito
- [ ] Aplicar estilos responsive (mobile-first)
- [ ] Asegurar accesibilidad (labels, ARIA attributes, navegación con teclado)

### Estructura del Formulario

```typescript
Secciones:
1. Información Personal
   - Nombre*
   - Apellido*
   - Email*
   - Teléfono*
   - Dirección*

2. Educación* (Repetible)
   - Institución
   - Título/Grado
   - Campo de estudio
   - Fecha inicio
   - Fecha fin
   [Botón: + Agregar otra educación]

3. Experiencia Laboral* (Repetible)
   - Empresa
   - Cargo
   - Descripción
   - Fecha inicio
   - Fecha fin
   - ☑ Trabajo actual
   [Botón: + Agregar otra experiencia]

4. Currículum Vitae*
   - Upload de archivo (PDF/DOCX)
   - Mostrar nombre del archivo seleccionado
   - Validar tipo y tamaño

[Botón: Cancelar] [Botón: Guardar Candidato]
```

### Validaciones Frontend
- Email: validar formato con regex
- Teléfono: validar formato básico
- Campos requeridos: mostrar error si están vacíos
- Archivo CV: validar extensión (.pdf, .docx) y tamaño (< 5MB)
- Fechas: validar que fecha fin > fecha inicio

### Estados de UI
- **Loading**: Spinner/skeleton mientras se envía
- **Success**: ✅ "Candidato añadido exitosamente" (toast/alert verde)
- **Error**: ❌ Mensaje específico del error (toast/alert rojo)
- **Validation**: Mensajes de error debajo de cada campo inválido

### Mensajes de Usuario
- Success: "¡Candidato añadido exitosamente! Los datos se han guardado correctamente."
- Error de validación: "Por favor, corrige los errores en el formulario."
- Error de red: "No se pudo conectar con el servidor. Por favor, intenta nuevamente."
- Error de servidor: "Ocurrió un error al guardar el candidato. Por favor, contacta al administrador."
- Email duplicado: "Ya existe un candidato registrado con este email."

### Accesibilidad
- Labels asociados a inputs
- Mensajes de error con `role="alert"`
- Navegación completa con teclado (Tab, Enter)
- Focus visible en todos los elementos interactivos
- Atributos ARIA donde sea necesario

### Criterios de Aceptación
- ✅ Formulario renderiza con todos los campos requeridos
- ✅ Validaciones funcionan en tiempo real
- ✅ Se pueden agregar múltiples educaciones y experiencias
- ✅ Upload de archivos funciona correctamente
- ✅ Llamadas a API funcionan (POST, GET)
- ✅ Mensajes de éxito y error se muestran correctamente
- ✅ Formulario se resetea tras éxito
- ✅ Interfaz responsive en móvil, tablet y desktop
- ✅ Cumple con estándares de accesibilidad WCAG 2.1 AA
- ✅ Compatible con Chrome, Firefox, Safari y Edge

---

## Orden de Implementación Recomendado

1. **TICKET #1** (Base de Datos) - Sin dependencias, base para todo
2. **TICKET #2** (Backend) - Requiere modelos de BD
3. **TICKET #3** (Frontend) - Requiere APIs del backend

## Notas Técnicas

### Variables de Entorno (.env)
```
DATABASE_URL="postgresql://LTIdbUser:D1ymf8wyQEGthFR1E9xhCq@localhost:5432/LTIdb"
PORT=3010
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=5242880
```

### Testing
- Backend: Jest para tests unitarios de endpoints
- Frontend: React Testing Library para tests de componentes
- E2E: Considerar Cypress o Playwright (opcional)

### Seguridad
- Sanitizar inputs para prevenir SQL injection (Prisma lo hace automáticamente)
- Validar tipos de archivo para prevenir uploads maliciosos
- Implementar rate limiting en endpoints (futuro)
- No exponer stack traces en producción
