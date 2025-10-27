# 🧠 **AI Thinking Log**

> Documento de reflexión sobre mi proceso de trabajo con Inteligencia Artificial. 

---

## **1. Tu enfoque de trabajo con IA**

**Explica brevemente cómo abordas un proyecto desde cero cuando cuentas con un asistente de código.**  
_Respuesta:_ En estos casos uso un mix de estrategias al rededor de meta prompting. Le paso un rol, contexto, tarea, requerimientos técnicos y resultado esperado a una IA basada en texto como ChatGPT o CLAUDE para que me genere un prompt que setupee el proyecto desde cero. Si conozco las historias de uso principales o el giro del proyecto, lo comparto como contexto. Posteriormente paso el prompt a un asistente como CLAUDE Code. 

---

**¿Cómo decides qué tareas dejar a la IA y cuáles asumir tú directamente?**  
_Respuesta:_  Si no hay un style guide o estructura del proyecto definidas, dejo que la IA proponga todo, siempre bajo supervisión, reviso y apruebo manualmente todos los cambios, de esta manera entiendo desde el inicio todo el proyecto, y puedo detectar errores temprano o solicitar cambios de ser necesario. Si la IA comienza a generar código de baja calidad / no adecuado, tomo la tarea y para tareas posteriores comparto los ejemplos manuales.

Si hay un style guide o estructura definida, primero implemento un código base, intentando cubrir la mayor cantidad de escenarios posibles y del cual se pueda basar la IA para futuras implementación. Posteriormente le pido a la IA estudiar el código y dejo que implemente todo posteriormente siguiendo las reglas de arriba.

---

**¿Cómo defines el nivel de detalle del prompt?**  
_Respuesta:_ Me pongo en los zapatos de un Jr. Si un Jr es capaz de desarrollar la actividad sin más input de mi parte partiendo del PROMPT, el prompt tiene el suficiente nivel de detalle. Si no, debemos añadir más detalles.

---

**¿Qué aprendiste sobre el equilibrio entre delegar y razonar?**  
_Respuesta:_ Las herramientas actuales como Sonet 4.5 son capaces de implementar todo por si solas, siempre y cuando el Prompt, el contexto y los requerimientos sean de calidad. Sin embargo, siempre es necesario revisar todo lo que hace la IA manualmente, para entender el proyecto e incluso aprender cosas nuevas.

---

## **2. Aplicación práctica de lo aprendido en sesiones pasadas**

**Reflexiona sobre los conceptos vistos anteriormente**  
_(prompts efectivos, refinamiento, roles, iteraciones, testing, etc.)_  
_Respuesta:_  He tenido buenso resultados usado metaprompting y revisando que el Promt refinado incouya rol, contexto y testing. Es importante mencionar que los modelos actuales como Sonet 4.5 son capaces de hacer maravillas incluso con prompts no tan perfectos.

---

**¿Qué técnicas aplicaste?**  
_Respuesta:_ Metaprompting, roles, contexto detallado, resultado esperado, lista de tareas, testing.

---

**¿Qué cambió en tu forma de escribir prompts o estructurar el proyecto?**  
_Respuesta:_ Al momento no ha habido cambios.

---

**¿Qué hábitos mantuviste o mejoraste?**  
_Respuesta:_ Mantuve las revisiones manuales de todo el código implementado, lo cual considero best practice a menos que se trate de un proyeto de hobby con baja importancia.

---

## **3. Tu colaboración con la IA durante este ejercicio**

**Describe cómo fue la interacción.**  
_Respuesta:_ Alta si consideramos que revise y aprobé manualmente cada acción ejecutada y cada código implementado. Baja desde el punto de vista que solo usé dos prompts, el inicial que implementó todo y el final que solo fue una corrección menor.

---

**¿Qué funcionó bien o te sorprendió?**  
_Respuesta:_ Con un solo prompt Sonet 4.5 fue capaz de implementar todo el requerimiento, con un error menor.

---

**¿En qué momento la IA no entendió el contexto?**  
_Respuesta:_ No sucedió.

---

**¿Qué ajustes hiciste para lograr mejores resultados?**  
_Respuesta:_ No hice ajustes mayores, solo corregí un error menor después de la ejecución inicial.

---

## **4. Decisiones técnicas y de diseño**

**Explica brevemente las principales decisiones que tomaste en backend, frontend y base de datos.**  
_Respuesta:_ Dejé que el model tomara estas decisiones, las cuales me explicó y determiné que eran adecuadas, por lo cual le di el visto bueno. Dejo abajo un ejemplo de cómo lo explicó:

```
Checklist de Accionables para el Proyecto LTI
He creado un plan de trabajo estructurado en 19 tareas que cubren todo el ciclo de desarrollo. Aquí está el desglose:
Fase 1: Análisis y Planificación (Tareas 1-5)
Crear el archivo CLAUDE.md - Documentar el contexto del proyecto para que la IA tenga mejor comprensión
Analizar historia de usuario y criterios de aceptación - Entender completamente los requisitos
Diseñar el modelo de datos - Definir la estructura del modelo Candidate en Prisma
Definir arquitectura y tecnologías - Seleccionar herramientas y frameworks
Crear tickets de trabajo detallados - Segmentar en 3 tickets principales (Backend, Frontend, Base de Datos)
Fase 2: Desarrollo Backend (Tareas 6-8)
Implementar modelo de datos y migraciones - Crear schema de Prisma y ejecutar migraciones
Desarrollar endpoints del backend - APIs REST para CRUD de candidatos
Implementar validaciones y manejo de errores - Validación de email, campos obligatorios, etc.
Fase 3: Desarrollo Frontend (Tareas 9-13)
Crear interfaz de usuario - Formulario de registro de candidatos con todos los campos
Implementar validaciones del frontend - Validación en tiempo real de formularios
Desarrollar carga de documentos - Sistema para subir CV en PDF/DOCX
Integrar frontend con backend - Conectar con las APIs
Implementar mensajes de confirmación - UX para éxito y errores
Fase 4: Testing y Calidad (Tareas 14-16)
Pruebas unitarias del backend - Tests de endpoints y validaciones
Pruebas de integración completas - Verificar flujo completo end-to-end
Verificar accesibilidad y compatibilidad - Cross-browser testing y WCAG
Fase 5: Documentación y Entrega (Tareas 17-19)
Documentar prompts utilizados - Completar prompts-iniciales.md
Completar ai-thinking-log.md - Reflexión sobre trabajo con IA
Crear rama y preparar PR - Branch solved-iniciales y Pull Request
Tecnologías Propuestas
Basándome en el análisis del proyecto actual: Backend:
Express.js con TypeScript (ya configurado)
Prisma ORM para PostgreSQL
Multer para carga de archivos
Express-validator para validaciones
Jest para testing
Frontend:
React con TypeScript (ya configurado)
React Hook Form para manejo de formularios
Axios para llamadas HTTP
Componentes de UI: Material-UI o Ant Design (a elegir)
React Testing Library para tests
Base de Datos:
PostgreSQL (ya configurado con Docker)
Próximo Paso
¿Te gustaría que comience con la primera tarea (crear CLAUDE.md) y luego continuemos con el análisis detallado de la historia de usuario? O prefieres que modifique algún aspecto del checklist antes de empezar?
```

---

**Indica qué herramientas o frameworks seleccionaste y por qué.**  
_Respuesta:_ Dejé que el modelo los seleccionara.

---

**Menciona cualquier decisión arquitectónica relevante**  
_(estructuras, dependencias, convenciones, etc.)_  
_Respuesta:_ No hubo, las tomó el modelo, solo las validé.

---

## **5. Aprendizajes y próximos pasos**

**¿Qué descubriste sobre ti y tu forma de trabajar con IA?**  
_Respuesta:_ En un proyecto ya setupeado acelera enormemente la velocidad de implementación, sin embargo si fuera un proyecto productivo preferiría implementar funcionalidades pro primera vez personalmente, y dejar a la IA replicar las estructuras implementadas. En los proyectos que llevo de forma laboral, hay una gran cantidad de trabajo repetitivo que se beneficia de este tipo de implementaciones.

---

**¿Qué te gustaría mejorar para el siguiente ejercicio o proyecto?**  
_Respuesta:_ Incluir en el prompt inicial instrucciones para correr el proyecto y revisar que todo esté en orden. Solciitar alto detalley que se corran los tests. Migrar a TDD.
