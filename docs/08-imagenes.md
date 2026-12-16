# 8. Imágenes: generarlas con ChatGPT y ponerlas en el proyecto

Necesitamos **9 imágenes**: 5 para la galería del taller y 4 para el catálogo. Las vas a generar tú con ChatGPT, con tu cuenta, una por una.

> Son imágenes **provisionales**. Cuando el taller nos pase fotos reales, se reemplazan por esas (mismo nombre de archivo, y listo). Una foto real siempre da más confianza que una generada.

## Paso a paso

1. Abre https://chatgpt.com con tu cuenta.
2. Abre un **chat nuevo** para cada imagen (así una no "contamina" a la otra).
3. Copia y pega el prompt **completo** de la imagen (están más abajo, en inglés porque da mejores resultados).
4. Si sale algo raro (manos con 6 dedos, herramientas eléctricas, cables, texto, caras), dile: *"Regenerate. Fix: …"* y explica qué arreglar. Repite hasta que esté bien.
5. Descárgala (botón de descargar sobre la imagen).
6. **Compríme** la imagen antes de meterla al proyecto:
   - Entra a https://squoosh.app y arrastra la imagen.
   - A la derecha elige **MozJPEG**, calidad **80**.
   - Descarga. Tiene que pesar **menos de 500 KB**.
7. **Renómbrala** exactamente como dice la tabla (minúsculas, guiones, sin tildes, `.jpg`).
8. Ponla en la carpeta que dice la tabla.
9. Mírala en el proyecto con `pnpm dev`.

> **¿Por qué en `src/assets/` y no en `public/`?** Lo que está en `src/assets/` lo optimiza Astro solo: genera tamaños para celular y PC, la pasa a WebP o AVIF y crea el JPG para la vista previa de WhatsApp. Lo que está en `public/` se sirve tal cual, pesado. Ver [05-env-y-seo.md](./05-env-y-seo.md).

## Lista de imágenes

| #   | Archivo                                        | Tamaño en ChatGPT          | Dónde se usa                  |
| --- | ---------------------------------------------- | -------------------------- | ----------------------------- |
| G1  | `src/assets/galeria/costura-a-mano.jpg`        | Horizontal (1536 × 1024)   | Galería, página de servicios  |
| G2  | `src/assets/galeria/tela-sobre-espuma.jpg`     | Horizontal (1536 × 1024)   | Galería, hero de Inicio (reemplaza `public/img/taller.webp`) |
| G3  | `src/assets/galeria/corte-de-tela.jpg`         | Vertical (1024 × 1536)     | Galería                       |
| G4  | `src/assets/galeria/espuma-y-cinchas.jpg`      | Cuadrada (1024 × 1024)     | Galería, sección "Proceso"    |
| G5  | `src/assets/galeria/vivo-cojin.jpg`            | Vertical (1024 × 1536)     | Galería, sección de telas     |
| C1  | `src/assets/catalogo/sofa-terracota.jpg`       | Horizontal (1536 × 1024)   | Catálogo                      |
| C2  | `src/assets/catalogo/butacon-salvia.jpg`       | Horizontal (1536 × 1024)   | Catálogo                      |
| C3  | `src/assets/catalogo/sofa-gris-carbon.jpg`     | Horizontal (1536 × 1024)   | Catálogo                      |
| C4  | `src/assets/catalogo/esquinero-mostaza.jpg`    | Horizontal (1536 × 1024)   | Catálogo                      |

Para pedir el tamaño, al final del prompt ya va escrito: `Aspect ratio: 3:2 landscape`, `2:3 portrait` o `1:1 square`.

---

## Galería del taller (5)

Todas comparten estas reglas (ya están dentro de cada prompt, no hace falta agregarlas):
- Solo **manos** y trabajo manual. **Nada** de herramientas eléctricas, grapadoras neumáticas, máquinas ni cables.
- **Sin caras**, sin texto, sin logos, sin marcas de agua.
- Luz natural de ventana, tonos cálidos, como foto de película de 35 mm. Fondo de taller desenfocado.

### G1 — Costura a mano

```
Photorealistic close-up photo of an upholsterer's hands hand-stitching the edge of a linen cushion with a curved upholstery needle and thick beige thread. Weathered, real-looking hands with natural proportions (five fingers each). Small craft workshop in Cuba, soft natural window light from the left, warm tones, shallow depth of field, blurred background of fabric rolls and thread spools on wooden shelves. Shot on 35mm film, subtle grain, documentary style. No power tools, no machines, no cables, no faces, no text, no logos, no watermark. Aspect ratio: 3:2 landscape.
```

### G2 — Tela sobre la espuma (reemplaza a `taller.webp`)

```
Photorealistic photo of an upholsterer's hands pulling and smoothing blue-grey woven fabric over the foam padding of a sofa arm. The bare wooden frame and jute webbing straps are partly visible below. Only hands and forearms in a rolled-up denim shirt, no face. Small traditional upholstery workshop, wooden workbench with scissors, chalk and a tape measure in the soft-focus background, fabric rolls leaning on a stone wall. Warm natural window light, shot on 35mm film, documentary style. The hands hold only fabric, no tools in hand. No power tools, no staple gun, no machines, no cables, no text, no logos, no watermark. Aspect ratio: 3:2 landscape.
```

### G3 — Corte de tela

```
Photorealistic overhead photo of hands cutting terracotta-colored upholstery fabric with large steel tailor's scissors on a worn wooden workbench. A chalk line marks the cut, a yellow tape measure and a piece of tailor's chalk lie next to the fabric. Natural daylight, warm tones, 35mm film look, subtle grain. Hands with natural proportions. No power tools, no machines, no cables, no faces, no text, no logos, no watermark. Aspect ratio: 2:3 portrait.
```

### G4 — Espuma y cinchas

```
Photorealistic photo of a chair seat being rebuilt: a wooden frame with interwoven jute webbing straps, and a thick block of fresh yellow upholstery foam being placed on top by two hands. Workshop table, sawdust and fabric scraps around, soft natural light, warm tones, 35mm film look, shallow depth of field. No power tools, no machines, no cables, no faces, no text, no logos, no watermark. Aspect ratio: 1:1 square.
```

### G5 — Detalle del vivo de un cojín

```
Photorealistic macro photo of the piped edge (welt cord seam) of a terracotta linen cushion, showing neat, even hand stitches with natural thread. In the soft-focus background: wooden spools of thread in earthy colors (ochre, sage green, cream) on a workbench. Warm natural light, 35mm film look, subtle grain. No hands needed. No machines, no cables, no text, no logos, no watermark. Aspect ratio: 2:3 portrait.
```

---

## Catálogo (4)

Todas: **un solo color liso** (sin estampados, sin rayas, sin botones de colores), diseño sencillo, foto de producto en una sala real y sencilla.

### C1 — Sofá de 3 plazas terracota

```
Photorealistic product photo of a simple modern 3-seat sofa upholstered in solid terracotta linen fabric, one single plain color, no pattern. Clean straight lines, loose seat and back cushions with thin self-colored piping, short light wooden legs. Placed in a bright, simple living room with a plain off-white wall and Cuban patterned floor tiles in muted colors. Soft natural daylight, eye-level front three-quarter view, the whole sofa visible with some space around it. No people, no text, no logos, no watermark, no extra decoration on the sofa. Aspect ratio: 3:2 landscape.
```

### C2 — Butacón verde salvia

```
Photorealistic product photo of a single classic armchair (butacón) upholstered in solid sage green fabric, one single plain color, no pattern. Rounded arms, firm seat cushion, simple wooden feet. Placed next to a window in a simple room with a plain off-white wall and terracotta floor tiles. Soft natural daylight, front three-quarter view, the whole armchair visible. No people, no text, no logos, no watermark, no throw pillows. Aspect ratio: 3:2 landscape.
```

### C3 — Sofá de 2 plazas gris carbón

```
Photorealistic product photo of a compact 2-seat loveseat upholstered in solid charcoal grey fabric, one single plain color, no pattern. Simple square arms, two seat cushions, slim dark wooden legs. Plain light beige wall, polished concrete floor, a small potted plant at the edge of the frame. Soft natural daylight, front three-quarter view, the whole loveseat visible. No people, no text, no logos, no watermark. Aspect ratio: 3:2 landscape.
```

### C4 — Sofá esquinero mostaza

```
Photorealistic product photo of an L-shaped corner sofa upholstered in solid mustard yellow fabric, one single plain color, no pattern. Simple modern shape, firm seat cushions, low wooden legs. Bright simple living room with a plain white wall and light tiled floor. Soft natural daylight, elevated three-quarter view so both sides of the L are visible. No people, no text, no logos, no watermark, no throw pillows. Aspect ratio: 3:2 landscape.
```

---

## Revisa cada imagen antes de guardarla

- [ ] ¿Las manos tienen 5 dedos y se ven normales?
- [ ] ¿No hay herramientas eléctricas, cables, máquinas ni grapadoras?
- [ ] ¿No hay texto, letras raras, logos ni marcas de agua?
- [ ] Catálogo: ¿el mueble es de **un solo color**, sin estampado?
- [ ] ¿Pesa menos de 500 KB después de Squoosh?
- [ ] ¿El nombre del archivo es exactamente el de la tabla?

## Cómo se usan en el código

Opencode te va a ayudar con esto en las tareas de la hoja de ruta. Un ejemplo para que veas la idea:

```astro
---
import { Image } from 'astro:assets';
import costura from '../assets/galeria/costura-a-mano.jpg';
---
<Image
  src={costura}
  alt="Manos de tapicero cosiendo a mano el borde de un cojín de lino"
  width={800}
/>
```

- El `alt` describe **lo que se ve**, en español. Nada de `alt="imagen"` ni `alt="foto1"`.
- En el catálogo la foto va en el frontmatter del `.md` (`imagen: ../../assets/catalogo/sofa-terracota.jpg`) y Astro la valida con `image()` en `content.config.ts`.
