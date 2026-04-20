# 📧 CÓMO ENVIAR RESULTADOS POR EMAIL AL USUARIO

## OPCIÓN 1: AUTOMATION EN CONVERTKIT (MÁS FÁCIL) ✅

Esta es la forma más sencilla y profesional.

### Cómo funciona:
1. Usuario completa test → se suscribe a ConvertKit
2. ConvertKit dispara automation automática
3. Usuario recibe email con enlace personalizado a sus resultados

### Pasos en ConvertKit:

#### 1. Crear Automation:
- ConvertKit → Automations → "Create Automation"
- Template: "Welcome sequence" o "Blank"
- Trigger: "Subscribes to a form" → Selecciona "Clare form"

#### 2. Crear Email:
- Asunto: "Tu Perfil de Exposición a Disruptores Endocrinos"
- Contenido:

```
Hola {{first_name | default: 'Familia'}},

Gracias por completar el test de Disruptores Endocrinos.

📊 TU PUNTUACIÓN GLOBAL: {{scoring_global | default: 'Ver resultados'}}

Aquí está tu análisis completo:

🍳 Cocina: {{scoring_cocina | default: '--'}}/10
🧴 Cosmética: {{scoring_cosmetica | default: '--'}}/10  
💧 Agua: {{scoring_agua | default: '--'}}/10
🏡 Entorno: {{scoring_entorno | default: '--'}}/10

👉 [VER ANÁLISIS DETALLADO](https://tu-test.netlify.app/resultado-email?token={{subscriber.id}})

Este análisis identifica tus 3 áreas de mayor riesgo y te da 
acciones inmediatas para proteger a tu familia.

Si quieres el protocolo completo paso a paso:
👉 [ACCEDER AL CURSO](https://medicinadesalon.com/products/courses/Disruptores)

Un saludo,
Medicina de Salón
```

#### 3. Delay:
- Configurar para enviarse "Immediately" (inmediatamente)

✅ **Listo!** Cada persona que complete el test recibirá su email automáticamente.

---

## OPCIÓN 2: EMAIL CON RESULTADOS EMBEBIDOS (AVANZADO)

Crear un email con HTML que muestre los resultados directamente dentro del email.

### Ventajas:
- Usuario ve resultados sin click adicional
- Muy visual e impactante

### Desventajas:
- Más complejo de configurar
- Limitaciones de HTML en email

### Implementación:

Crear template HTML en ConvertKit con merge tags:

```html
<div style="background: #f9fafb; padding: 20px;">
  <div style="max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px;">
    
    <h2 style="color: #1D8A99;">Tu Perfil de Exposición</h2>
    
    <div style="background: #fef2f2; border: 2px solid #fca5a5; padding: 20px; margin: 20px 0; border-radius: 8px;">
      <h3 style="color: #dc2626;">Puntuación Global: {{scoring_global}}/10</h3>
      <p>Nivel de exposición: <strong>{{exposure_level | default: 'ALTO'}}</strong></p>
    </div>
    
    <h3>Tus Áreas de Riesgo:</h3>
    <ul>
      <li>🍳 Cocina: {{scoring_cocina}}/10</li>
      <li>🧴 Cosmética: {{scoring_cosmetica}}/10</li>
      <li>💧 Agua: {{scoring_agua}}/10</li>
      <li>🏡 Entorno: {{scoring_entorno}}/10</li>
    </ul>
    
    <a href="CURSO_URL" style="display: block; background: #F45B69; color: white; padding: 15px; text-align: center; text-decoration: none; border-radius: 8px; margin: 20px 0;">
      PROTEGE A TU FAMILIA AHORA
    </a>
  </div>
</div>
```

---

## OPCIÓN 3: PÁGINA DE RESULTADOS CON TOKEN (MUY AVANZADO)

Crear una URL única para cada usuario donde puedan ver sus resultados siempre.

### Cómo funciona:
1. Guardar resultados en base de datos con token único
2. Enviar email con enlace: `tu-test.com/resultado/ABC123`
3. Usuario puede volver a ver sus resultados cuando quiera

### Requiere:
- Base de datos (Supabase, Firebase, etc.)
- Backend para guardar/recuperar resultados
- Más complejo pero muy profesional

---

## OPCIÓN 4: ENVIAR PDF CON RESULTADOS (PREMIUM)

Generar un PDF personalizado y enviarlo por email.

### Ventajas:
- Usuario tiene documento descargable
- Muy profesional
- Puede imprimirlo

### Requiere:
- Servicio de generación de PDFs (jsPDF, PDFMake, etc.)
- Email service que permita attachments

---

## MI RECOMENDACIÓN: OPCIÓN 1 (CONVERTKIT AUTOMATION)

Es la más fácil y funciona perfectamente para tu caso:

✅ Configuración en 10 minutos
✅ Sin código adicional
✅ Emails personalizados con merge tags
✅ Incluye los scores del test
✅ Links directos al curso

**¿Quieres que te ayude a configurar la automation en ConvertKit?**

Te puedo dar el template exacto del email para copiar-pegar.

---

## PARA IMPLEMENTAR AHORA:

**PASO 1:** Asegúrate que ConvertKit recibe los custom fields:
- scoring_global
- scoring_cocina
- scoring_cosmetica
- scoring_agua
- scoring_entorno

(Ya están configurados en el código)

**PASO 2:** Crear automation en ConvertKit
**PASO 3:** Crear email con template de arriba
**PASO 4:** Testear con tu propio email

**¿Te ayudo con el PASO 2 y 3?** Te doy el template exacto.
