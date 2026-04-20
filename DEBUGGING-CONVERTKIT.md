# 🔍 DEBUGGING CONVERTKIT - POR QUÉ NO LLEGAN EMAILS

## PASO 1: VERIFICAR LOGS EN NETLIFY

1. Ve a tu dashboard de Netlify
2. Click en tu site "Test-disruptores"
3. Click en "Functions" o "Logs" en el menú lateral
4. Busca logs recientes cuando alguien envía el email
5. Deberías ver algo como:

```
[ConvertKit] Attempting subscription: { email: "test@example.com", firstName: "...", formId: "9345100" }
[ConvertKit] Success: {...}
```

O si falla:
```
[ConvertKit] API Error: { message: "..." }
```

**¿Qué hacer según el log?**

### Si ves "Success":
✅ La API funciona correctamente
→ Problema: El form NO está configurado para recibir subscribers
→ Solución: Ver PASO 2

### Si ves "API Error":
❌ Hay un problema con la API
→ Revisa el mensaje de error específico
→ Posibles causas:
  - API Key incorrecta
  - Form ID incorrecto
  - Form desactivado

### Si NO ves logs:
❌ La función API ni siquiera se está ejecutando
→ Problema en el código o en Netlify
→ Solución: Ver PASO 3

---

## PASO 2: CONFIGURAR EL FORM EN CONVERTKIT

El form "Clare form" puede no estar configurado correctamente.

### Opción A: Usar un FORM diferente

1. Ve a ConvertKit → Forms
2. Crea un form nuevo tipo "Inline" o "Modal"
3. Nombre: "Test Disruptores - Captura"
4. En Settings → copia el Form ID
5. Reemplázalo en el código (línea 4 de `app/api/convertkit/route.ts`)

### Opción B: Verificar configuración del form actual

1. Ve a tu form "Clare form"
2. Click en "Settings"
3. Asegúrate que:
   - ✅ El form está "Published" (no en draft)
   - ✅ No tiene doble opt-in activado (eso requiere confirmación)
   - ✅ Está permitiendo subscripciones por API

---

## PASO 3: VERIFICAR QUE LA API ESTÁ DEPLOYADA

1. Ve a: `https://TU-SITE.netlify.app/api/convertkit`
2. Deberías ver un error (porque es POST only)
3. Si ves "Page not found" → La API no está deployada

**Solución si no está deployada:**
- Re-deploy en Netlify
- Verifica que la carpeta `app/api/convertkit/route.ts` existe

---

## PASO 4: TEST MANUAL DE LA API

Vamos a probar la API directamente:

### Usando Postman o Thunder Client:

```
POST https://TU-SITE.netlify.app/api/convertkit
Content-Type: application/json

{
  "email": "test@test.com",
  "firstName": "Test",
  "tags": ["Test_Manual"],
  "fields": {
    "scoring_global": 5.5
  }
}
```

**Resultado esperado:**
```json
{
  "success": true,
  "data": { ... }
}
```

Si funciona → El problema es en el form de ConvertKit
Si NO funciona → El problema es en la API o configuración

---

## PASO 5: ALTERNATIVA - USAR ZAPIER

Si ConvertKit sigue dando problemas, podemos usar Zapier como intermediario:

1. Crear un Webhook en Zapier
2. Cambiar la API para enviar a Zapier
3. Zapier envía a ConvertKit

Esto es más complejo pero 100% fiable.

---

## SOLUCIÓN RÁPIDA TEMPORAL

Mientras debuggeamos, podemos hacer que los emails se envíen a tu email directamente:

1. Configurar un email automation en ConvertKit
2. Cuando alguien se suscribe al form → enviar email automático
3. Contenido del email: enlace a ver resultados

¿Quieres que implemente esto?

---

## NECESITO TU AYUDA PARA DEBUGGEAR:

Por favor, haz lo siguiente:

1. Completa el test tú misma con un email de prueba
2. Ve a Netlify → Functions → Logs
3. Copia TODO el log que veas
4. Pégamelo aquí

Con eso sabré exactamente qué está fallando.
