# Lo que se produce a sí mismo · XR

Experiencia WebXR para **Meta Quest 2** hecha con [XR Blocks](https://github.com/google/xrblocks) 0.25 y three.js 0.186.
Tres piezas de nubes de puntos (Hakea, Corazones, Sendero). Cada pieza tiene una sola interacción, cada interacción deja un trazo y los tres trazos forman el símbolo final de la persona.

| Pieza | Interacción | Cómo se hace en el visor | Trazo |
|---|---|---|---|
| N·01 Hakea | Perturbar y reparar | Pasa la mano (seguimiento de manos) o el control a través de las hojas. También funciona apuntando con el gatillo apretado. La planta se dispersa y se rehace sola. | gesto |
| N·02 Corazones | Tu presencia cambia la estructura | Acércate despacio para abrirla. Aléjate o muévete rápido para que se recoja. | pulso |
| N·03 Sendero | El camino se hace al andar | Camina, o marca el paso en tu lugar (se detecta el balanceo de la cabeza). Son 16 pasos. | recorrido |

El cierre compone los tres trazos en un símbolo frente a ti y después lo deja en el suelo, a tus pies.

**Énfasis de cada gesto:** respuesta en los puntos (rosado, dispersión, borde de crecimiento), corchetes y etiquetas del detector, ondas en el suelo, sonido sintetizado y vibración de los controles.

## Estructura

```
dist/            ← lo que se publica (estático, autocontenido)
  index.html
  js/            ← app empaquetada con three + XR Blocks
  data/          ← nubes de puntos submuestreadas (70 000 pts c/u) + meta.json
  sim.json       ← sala vacía para el simulador de escritorio
src/main.js      ← todo el código de la experiencia
src/font-outfit.js ← tipografía Outfit en MSDF con tildes (la Inter por defecto no las trae)
build.mjs        ← empaquetado con esbuild
```

## Probar en el computador (simulador)

```bash
npm run serve
# abre http://localhost:8080/?formFactor=desktop
```

Controles del simulador:
- **Clic derecho y arrastrar:** mirar.
- **W A S D:** caminar.
- **Clic izquierdo:** seleccionar. Mantenerlo apretado y arrastrar sobre la hakea la perturba.
- **F:** un paso (sirve para probar el sendero).
- Para entrar a una esfera, apúntala con el clic, o mírala fijo 2 segundos.

Con `?formFactor=desktop&lite` se cargan menos puntos, para computadores lentos.

## Abrir en el Quest 2

WebXR exige un origen seguro: HTTPS, o `localhost`.

**Opción A · por cable (lo más rápido para probar)**
1. Activa el modo desarrollador del Quest y conéctalo por USB.
2. En el computador ejecuta `npm run serve`, y en otra terminal `npm run quest`, que hace `adb reverse tcp:8080 tcp:8080`.
3. En el Quest Browser abre `http://localhost:8080` y toca **Enter XR**.

**Opción B · publicar la carpeta `dist/`** en un hosting con HTTPS (GitHub Pages, Netlify, Vercel…) y abrir esa URL en el Quest Browser.

Experiencia **de pie**, área mínima recomendada de **2 × 2 m**. Las esferas vienen hacia ti, así que no hace falta salir del guardián. Para el sendero basta con marcar el paso en el lugar.

## Recompilar

```bash
npm install
npm run build
```

Los valores que vale la pena ajustar están al principio de `src/main.js`: `RING_R`, `NODE_H`, `POINTS_XR` (puntos por pieza en el visor), `STEPS_GOAL`, y en `NODES` la escala, la distancia y los textos de cada pieza.

## Pendiente de verificar en el dispositivo

Se probó todo el flujo en el simulador de escritorio. En el Quest 2 hay que confirmar:
- la tasa de cuadros con 3 × 42 000 puntos (si baja, reducir `POINTS_XR`);
- la sensibilidad de la detección de pasos en el lugar (umbral de 1,2 cm de balanceo);
- la intensidad de la vibración;
- la legibilidad del texto de los paneles.
