# Lo que se produce a sí mismo · XR

Experiencia WebXR para **Meta Quest 2** hecha con [XR Blocks](https://github.com/google/xrblocks) 0.25 y three.js 0.186.
Tres piezas de nubes de puntos (Hakea, Corazones, Sendero). Cada pieza tiene una sola interacción, cada interacción deja un trazo y los tres trazos forman el símbolo final de la persona.

| Pieza | Interacción | En el visor | Trazo |
|---|---|---|---|
| N·01 Hakea | Perturbar y reparar | Pasa la mano o el control por las hojas, o apunta con el gatillo apretado. La planta se dispersa y se rehace sola. | gesto |
| N·02 Corazones | Tu presencia cambia la estructura | Acércate despacio para que se abra. Aléjate o muévete rápido para que se recoja. | pulso |
| N·03 Sendero | El camino se hace al andar | Camina, o marca el paso en tu lugar. Son 16 pasos. | recorrido |

Al final, los tres trazos se componen frente a ti en tu símbolo, que después queda en el suelo, a tus pies.

## Publicar con GitHub Pages

La carpeta `docs/` ya trae la app compilada.

1. Sube este repositorio a GitHub (los comandos están más abajo).
2. En el repositorio entra a **Settings → Pages**.
3. En **Source** elige **Deploy from a branch**, luego la rama `main` y la carpeta `/docs`, y guarda.
4. En uno o dos minutos la app queda en `https://<usuario>.github.io/<repositorio>/`.
5. Abre esa URL en el **Quest Browser**, sin agregarle parámetros, y toca **Entrar en VR**.

Si algo falla en el visor, abre la URL con `?debug` al final: abajo a la izquierda aparecen el estado de WebXR y los errores.

```bash
git init
git add .
git commit -m "Tres esferas XR"
git branch -M main
git remote add origin https://github.com/<usuario>/<repositorio>.git
git push -u origin main
```

## Desarrollo

```bash
npm install
npm run build   # regenera docs/ a partir de src/ y public/
npm run serve   # http://localhost:8080/?formFactor=desktop  (simulador de escritorio)
```

Después de cambiar el código, ejecuta `npm run build` y sube los cambios de `docs/` junto con los de `src/`.

Controles del simulador:
- **Clic derecho y arrastrar:** mirar.
- **W A S D:** caminar.
- **Clic izquierdo:** seleccionar. Mantenerlo apretado y arrastrar sobre la hakea la perturba.
- **F:** un paso.

Con `?formFactor=desktop&lite` se cargan menos puntos.

Para probar en el Quest por cable, sin publicar:
1. Activa el modo desarrollador y conecta el visor por USB.
2. Ejecuta `npm run serve` y, en otra terminal, `npm run quest`.
3. En el Quest Browser abre `http://localhost:8080` y toca **Entrar en VR**.

## Estructura

```
src/main.js          experiencia completa (escena, interacciones, trazos, símbolo, UI, audio, hápticos)
src/font-outfit.js   tipografía Outfit en MSDF con tildes (la Inter por defecto no las trae)
public/              archivos estáticos: index.html, nubes de puntos (data/), sala vacía del simulador
docs/                salida compilada que publica GitHub Pages
build.mjs            empaquetado con esbuild
```

Los valores que vale la pena ajustar están al principio de `src/main.js`: `POINTS_XR` (puntos por pieza en el visor; bájalo si el Quest va lento), `RING_R`, `NODE_H`, `STEPS_GOAL`, y en `NODES` la escala, la distancia y los textos de cada pieza.

## Créditos

- Nubes de puntos: [expanded-interface/PLY_Files](https://github.com/expanded-interface/PLY_Files), submuestreadas a 70 000 puntos por pieza.
- Tipografía: Outfit (SIL Open Font License).
- Marco: autopoiesis, de Humberto Maturana y Francisco Varela.
