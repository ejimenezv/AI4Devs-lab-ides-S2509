## PROMPT INICIAL

A continuación se presenta el promp inicial otorgado a CLAUDE Code. Claude fue capaz de planear la implementación, crear un checklist de actividades e irlas ejecutando una por una. Solo tuve que dar aprobación para iniciar y para implementar las ediciones.

```markdown

Como Sr Software Engineer con más de 10 años de experiencia desarrollando aplicaciones con React, NodeJS y PostgreSQL, me ayudarás a resolver la siguiente actividad.

Como contexto, considera que estoy en un curso de desarrollo de software potenciado por IA, y esta primera actividad deberá reflejar los conocimientos que hemos adquirido a la fecha. Ya he clonado el proyecto y he logrado correr el back end, back end y levantado la base de datos.

El resultado esperado es un software funcional donde se ha implementado la historia de usuario indicada, así como los archivos ai-thinking-log.md y prompts-iniciales.md que ya he creado en el proyecto.

Analiza la actividad y genera un checklist de accionables para llevar a cabo el proyecto. Incluye: Estudiar y entender la estructura del proyecto, general el archivo CLAUDE.md, estudiar la historia de usuario y los criterios de aceptación, diseñar una solución que cumpla con lo solicitado, proponer tecnologías o frameworks a implementar, definir los tickets de trabajo para segmentar las tareas, trabajar en cada ticket de manera individual, probar que cada implementación funcione correctamente, finalmente realizar pruebas integradas y corregir errores de exsitir. Ten la libertad de proponer un checklist más refinado, modificalo si lo ves necesario.

---

ACTIVIDAD:

✍️ Definición y desarrollo del primer ticket del proyecto LTI 🔴
Mentor
Oscar Torres Fernandez
 
🚨 La fecha límite es Domingo 26 de octubre al final del día, 
independientemente del país.
Antes de nuestro próximo laboratorio, te invitamos a realizar tus primeros tickets de trabajo utilizando un entorno impulsado por inteligencia artificial.

Para ello, partiremos de un proyecto base común para tod@s, creado por los mentores siguiendo un proceso similar al que tú realizaste en el ejercicio anterior. Este proyecto servirá como punto de partida estándar para que lo clones e importes en tu IDE con IA (como Cursor, VS Code o JetBrains).

El objetivo es que explores cómo la IA puede acompañarte en las tareas de desarrollo cotidianas, desde la comprensión del código hasta la generación o mejora de componentes.

1. Descarga el repositorio base desde GitHub
Para esta sesión, utilizaremos un repositorio base común alojado en GitHub.
Este proyecto te servirá como punto de partida para trabajar los primeros tickets y experimentar con el asistente de código en tu IDE.

AI4Devs-lab-ides

2. Inicializa el proyecto
En el archivo README.md encontrarás las instrucciones necesarias para arrancar el proyecto, tanto en su backend, frontend como en la base de datos.
Léelas con atención antes de comenzar para asegurarte de que todo funcione correctamente.

3. Realiza el ejercicio
Una vez que el proyecto esté funcionando correctamente, llega el momento de comenzar a trabajar en el ticket asignado.

A continuación encontrarás la historia de usuario que deberás desarrollar en esta actividad:

Añadir Candidato al Sistema
Como reclutador,
Quiero tener la capacidad de añadir nuevos candidatos al sistema ATS,
Para poder gestionar sus datos y procesos de selección de manera eficiente.

Criterios de Aceptación
Acceso a la función:
Debe existir un botón o enlace claramente visible en el dashboard principal del reclutador que permita añadir un nuevo candidato.

Formulario de registro:
Al seleccionar la opción de añadir candidato, se mostrará un formulario con los siguientes campos obligatorios:

Nombre

Apellido

Correo electrónico

Teléfono

Dirección

Educación

Experiencia laboral

Validación de datos:
El formulario debe validar la información antes de enviarla.

El correo electrónico debe tener un formato válido.

Los campos obligatorios no deben quedar vacíos.

Carga de documentos:
El reclutador podrá cargar el CV del candidato en formato PDF o DOCX.

Confirmación de registro:
Tras enviar el formulario correctamente, el sistema mostrará un mensaje de confirmación indicando que el candidato fue añadido exitosamente.

Manejo de errores:
En caso de error (por ejemplo, un fallo de conexión con el servidor), el sistema debe mostrar un mensaje informativo y claro para el usuario.

Compatibilidad y accesibilidad:
La funcionalidad debe ser usable desde distintos dispositivos y navegadores, cumpliendo con buenas prácticas de accesibilidad.

Además del código y los prompts utilizados, deberás incluir en tu entrega un archivo llamado ai-thinking-log.md en la raíz del proyecto.

Este documento debe reflejar tu proceso de pensamiento, análisis y aprendizaje sobre cómo trabajas con inteligencia artificial dentro de un entorno de desarrollo profesional.

El objetivo no es evaluar el código, sino cómo piensas como Senior Developer asistido por IA: tus decisiones, estrategias, sesgos, aprendizajes y evolución desde las sesiones anteriores.

Contenido esperado del archivo ai-thinking-log.md
Estructura sugerida (puedes adaptarla, pero debe contener estos puntos):

Tu enfoque de trabajo con IA
Explica brevemente cómo abordas un proyecto desde cero cuando cuentas con un asistente de código.

¿Cómo decides qué tareas dejar a la IA y cuáles asumir tú directamente?

¿Cómo defines el nivel de detalle del prompt?

¿Qué aprendiste sobre el equilibrio entre delegar y razonar?

Aplicación práctica de lo aprendido en sesiones pasadas
Reflexiona sobre los conceptos vistos anteriormente (prompts efectivos, refinamiento, roles, iteraciones, testing, etc.)

¿Qué técnicas aplicaste?

¿Qué cambió en tu forma de escribir prompts o estructurar el proyecto?

¿Qué hábitos mantuviste o mejoraste?

Tu colaboración con la IA durante este ejercicio
Describe cómo fue la interacción:

¿Qué funcionó bien o te sorprendió?

¿En qué momento la IA no entendió el contexto?

¿Qué ajustes hiciste para lograr mejores resultados?

Decisiones técnicas y de diseño

Explica brevemente las principales decisiones que tomaste en backend, frontend y base de datos.

Indica qué herramientas o frameworks seleccionaste y por qué.

Menciona cualquier decisión arquitectónica relevante (estructuras, dependencias, convenciones, etc.).

Aprendizajes y próximos pasos
Cierra con una reflexión personal:

¿Qué descubriste sobre ti y tu forma de trabajar con IA?

¿Qué te gustaría mejorar para el siguiente ejercicio o proyecto?

Notas de Diseño
La interfaz debe ser intuitiva y fácil de usar, reduciendo la curva de aprendizaje para nuevos reclutadores.

Se recomienda integrar autocompletado para los campos de educación y experiencia laboral, aprovechando datos preexistentes en el sistema.

Tareas Técnicas
Implementar la interfaz de usuario para el formulario de registro de candidatos.

Desarrollar el backend encargado de procesar y almacenar la información del formulario.

Garantizar la seguridad y privacidad de los datos personales de los candidatos.

Desarrollo del Ejercicio
Como puedes ver, existen tres tareas técnicas principales para completar este ejercicio:

Desarrollar el backend

Implementar el frontend

Configurar la base de datos

Dado que el proyecto base aún está vacío, deberás realizar tareas adicionales como crear el modelo de datos, definir las entidades y ejecutar las migraciones en PostgreSQL, entre otras configuraciones necesarias.

Recomendación
Antes de comenzar a programar, define cuidadosamente los tres tickets de trabajo (uno por cada componente) y utilízalos como input para tu asistente de código.

💡 Recuerda que en esta fase trabajaremos únicamente con asistentes integrados en IDEs, como GitHub Copilot, CodeGPT o Cursor.
Ya no usaremos chatbots externos.

Entregable
Tu entrega deberá realizarse mediante un Pull Request (PR) en el repositorio correspondiente.
Asegúrate de:

Incluir todos los archivos modificados en su ubicación correspondiente.

Añadir un archivo llamado prompts-iniciales.md en la raíz del proyecto, donde documentes los prompts utilizados.

Añadir un archivo llamado ai-thinking-log.md, con una reflexión sobre tu trabajo con la IA, aprendizajes y técnicas aplicadas.

Pasos para entregar tu ejercicio
Haz un fork del repositorio (botón “Fork” en la esquina superior derecha).

Clona tu fork localmente; será un proyecto con el mismo nombre pero bajo tu usuario.

Completa el ejercicio, rellenando el prompt y desarrollando los archivos necesarios.

Crea una nueva rama para tu entrega, con el formato:

solved-iniciales
 
Haz commit de tus cambios.

Ejecuta git push para subirlos a tu repositorio.

En GitHub, aparecerá un aviso para crear el Pull Request (PR).

Si por alguna razón el PR falla, puedes enviar tu proyecto en un archivo .zip a jorge@lidr.co.

```

---

## PROMP Corrección de error

Solo fue necesario un prompt adicional para completar la entrega, para corregir un error en el proyecto.

```markdown

Corrí el proyecto pero cuando intento añadir un candidato me muestra el error:

El nombre es obligatorio, El nombre debe tener entre 2 y 100 caracteres, El apellido es obligatorio, El apellido debe tener entre 2 y 100 caracteres, El email es obligatorio, Debe proporcionar un email válido, El teléfono es obligatorio, El teléfono debe tener un formato válido, La dirección es obligatoria, La dirección debe tener entre 5 y 500 caracteres, Debe proporcionar al menos una educación, Debe proporcionar al menos una experiencia laboral

Sin embargo, llené la información correctamente. El error lo dispara el back end, adjunto el payload:

FORM DATA

candidateData 
{"firstName":"Enrique","lastName":"Jiménez","email":"enjimenez@live.com.mx","phone":"5512287343","address":"Jose Marti 179","educations":[{"institution":"ITESM","degree":"Ing en Mecatrónica","fieldOfStudy":"STEM","startDate":"2012-01-01","endDate":"2016-01-01"},{"institution":"UNIR","degree":"Maestría en Ing de Software","fieldOfStudy":"STEM","startDate":"2018-01-01","endDate":"2019-01-01"}],"workExperiences":[{"company":"Point Verde","position":"Dev Analista","description":"DESCRIPCION","startDate":"2016-01-01","endDate":"2017-01-01","isCurrent":false},{"company":"Trionix","position":"CTO","description":"DES CTO","startDate":"2017-01-01","endDate":"2025-10-26","isCurrent":false}]}

Adjunto la respuesta:
{
    "success": false,
    "errors": [
        {
            "field": "firstName",
            "message": "El nombre es obligatorio"
        },
        {
            "field": "firstName",
            "message": "El nombre debe tener entre 2 y 100 caracteres"
        },
        {
            "field": "lastName",
            "message": "El apellido es obligatorio"
        },
        {
            "field": "lastName",
            "message": "El apellido debe tener entre 2 y 100 caracteres"
        },
        {
            "field": "email",
            "message": "El email es obligatorio"
        },
        {
            "field": "email",
            "message": "Debe proporcionar un email válido"
        },
        {
            "field": "phone",
            "message": "El teléfono es obligatorio"
        },
        {
            "field": "phone",
            "message": "El teléfono debe tener un formato válido"
        },
        {
            "field": "address",
            "message": "La dirección es obligatoria"
        },
        {
            "field": "address",
            "message": "La dirección debe tener entre 5 y 500 caracteres"
        },
        {
            "field": "educations",
            "message": "Debe proporcionar al menos una educación"
        },
        {
            "field": "workExperiences",
            "message": "Debe proporcionar al menos una experiencia laboral"
        }
    ]
}

Identifica y corrige el problema

```