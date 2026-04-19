# INSTRUCCIONES PENDIENTES - TEST DISRUPTORES

## 📧 CONVERTKIT - CONFIGURACIÓN EMAIL

### ¿A dónde van los emails?
Los emails van a ConvertKit usando la API key que ya está configurada.

### ¿Necesitas crear un FORM en Kit?
**SÍ**, necesitas crear un form específico para el test.

### Pasos:
1. Ve a ConvertKit → Forms
2. Click "Create a form"
3. Tipo: "Inline" o "Modal" (no importa, solo usaremos el ID)
4. Nombre: "Test Disruptores Endocrinos"
5. Una vez creado, ve a Settings del form
6. Copia el **Form ID** (es un número, ej: 7669097)
7. Abre el archivo: `app/api/convertkit/route.ts`
8. Cambia la línea 4:
   ```
   const CONVERTKIT_FORM_ID = 'TU_FORM_ID_AQUI';
   ```

### Tags que se crean automáticamente:
- `Test_Completado`
- `Exposicion_[nivel]` (alta/media/baja)
- `Perfil_[situación]` (embarazada, lactancia, etc.)
- `Riesgo_[area]_[nivel]` (cocina_critico, cosmetica_alto, etc.)

### Custom fields que se guardan:
- scoring_global
- scoring_cocina
- scoring_cosmetica
- scoring_agua
- scoring_entorno

---

## 🎬 ANIMACIONES - PANTALLAS INFO

### Opción 1: GIF animado en Canva
1. Diseña la pantalla en Canva
2. Añade animaciones básicas (fade in, slide, etc.)
3. Descarga como **GIF animado**
4. Súbeme el GIF
5. Lo integro reemplazando el PNG

### Opción 2: Video MP4 (MEJOR para "Calculando")
1. Diseña en Canva con animaciones
2. Descarga como **MP4 video**
3. Súbeme el MP4
4. Lo integro con autoplay loop

**IMPORTANTE:** 
- GIF: Max 2MB
- MP4: Max 5MB
- Mantén las dimensiones 1080x1920 (vertical móvil)

### ¿Qué pantallas necesitan animación?
1. **Calculando** (la 5) - CRÍTICA - Aquí un video queda genial
2. Las otras 4 pueden ser estáticas o con animación sutil

---

## ✅ CAMBIOS YA APLICADOS

- ✅ Logo nuevo integrado
- ✅ Título acortado
- ✅ 1.500 familias (no 8.500)
- ✅ Botón VISIBLE en todas las pantallas info
- ✅ Logo y título quitados del test
- ✅ Auto-avance en preguntas single-select
- ✅ Pantallas info en orden correcto (cocina→cosmética→agua)
- ✅ Pregunta cosmética reformulada
- ✅ Título resultados: "Tu Perfil de Exposición a Disruptores Endocrinos"
- ✅ Engagement con CONSECUENCIAS (no números abstractos)
- ✅ CTA cambiado: "Accede al Protocolo Completo"
- ✅ Descuento 30% visible (69.90€ → 48.93€)
- ✅ Timer 48h countdown
- ✅ Garantía 14 días mencionada

---

## 🎨 PARA TI - DISEÑO EN CANVA

### Si quieres mejorar las pantallas info:
1. Mantén 1080x1920 (vertical)
2. Añade animaciones básicas (fade, slide, bounce)
3. Descarga como GIF (estáticas) o MP4 (animadas)
4. Súbemelas y las integro

### Pantalla "Calculando" - Sugerencias animación:
- Silueta familia que aparece progresivamente
- Scan line que baja desde arriba
- Partículas/moléculas flotando
- Texto que aparece letra por letra
- Barra de progreso que se llena

Diseña lo que quieras y me lo pasas como MP4 📹
