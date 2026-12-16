# 6. Diseño: que no parezca hecho por una IA

Una web genérica da desconfianza. El cliente tiene que sentir que detrás hay un taller de verdad en Cienfuegos, con gente que cose. Si opencode te propone un diseño, compáralo con esta lista antes de aceptarlo.

## NO hagas esto (son las marcas de "web hecha con IA")

- **NO** degradados morados, azul-violeta o "aurora" de fondo.
- **NO** manchas borrosas de colores flotando detrás del contenido (`blur-3xl`, `blur-[100px]`).
- **NO** vidrio esmerilado (`backdrop-blur` + borde blanco translúcido) en todas las tarjetas.
- **NO** emojis como íconos (✨🚀💎🛋️). Usa íconos SVG de trazo, todos del mismo grosor.
- **NO** la fila de 3 tarjetas idénticas con ícono redondo arriba, título y dos líneas de texto, repetida en cada sección.
- **NO** todo con `rounded-2xl` + `shadow-xl`. Si todo resalta, nada resalta.
- **NO** frases vacías: "Transforma tu espacio", "Calidad que inspira", "Soluciones integrales", "Lleva tu hogar al siguiente nivel".
- **NO** números inventados ("+10 000 clientes felices", "99 % de satisfacción").
- **NO** fotos de stock de salas perfectas de revista. Usa fotos reales del taller y de trabajos terminados (aunque sean de celular, bien encuadradas y con buena luz).
- **NO** la fuente Inter en todo por defecto. Ya tenemos una serif (Newsreader) para títulos y una sans (Plus Jakarta Sans) para texto: úsalas.
- **NO** texto en degradado (`bg-clip-text text-transparent bg-gradient-to-r`).
- **NO** animaciones en cada elemento al hacer scroll.
- **NO** todo centrado. El texto largo se lee mejor alineado a la izquierda.

## SÍ haz esto

- **Colores del oficio.** La paleta sale de las telas: terracota, lino, salvia, mostaza, tinta café. Fondos claros cálidos, no blanco puro ni negro puro. (Ya están en `global.css`: pásalos a `@theme`.)
- **Fotos reales primero.** Antes/después de un mueble vale más que cualquier ilustración. Pídele fotos al dueño del negocio.
- **Lenguaje de la calle.** "Forramos tu juego de panchos", "Mándanos una foto por WhatsApp", "Vamos a tu casa a medir". Como habla el tapicero, no como un folleto.
- **Composición con intención.** Mezcla una sección a dos columnas con foto grande, otra en lista, otra con una cita de un cliente. No todas iguales.
- **Jerarquía con tipografía**, no con cajas: títulos grandes en serif, texto cómodo (16px), mucho aire.
- **Detalles del oficio.** Muestras de tela como círculos de color, una línea de costura punteada como separador, la cinta métrica como ícono. Pocos y bien hechos.
- **El botón de WhatsApp siempre a mano**, verde, con texto claro: "Pedir presupuesto por WhatsApp". En el celular, fijo abajo.
- **Datos concretos:** "Entre 7 y 12 días", "Vamos a medir a cualquier reparto de Cienfuegos", "Reparto Tulipán". La precisión da confianza.

## Antes de dar por bueno un diseño, pregúntate

1. Si le quito el nombre, ¿podría ser la web de cualquier negocio del mundo? → Si sí, rehazlo.
2. ¿Un cliente de 60 años lo entiende en el celular en 5 segundos? → Qué hacen, dónde están, cómo escribirles.
3. ¿Hay algo que se mueve sin motivo? → Quítalo.
4. ¿Cuántos clics hasta escribir por WhatsApp? → Tiene que ser **uno**, desde cualquier parte.
