# 04 · Debounce en búsquedas

Sin debounce, escribir `zapatillas` lanza **10 peticiones** (una por letra). Con debounce, solo se lanza **una**, cuando el usuario deja de escribir unos 300 ms.

```
Sin debounce:  z → za → zap → zapa → zapat → ... → zapatillas   (10 peticiones)
Con debounce:  ................................ zapatillas      (1 petición)
```

## Debounce vs. throttle
- **Debounce**: espera a que paren los eventos. Ideal para **buscadores** y autoguardado.
- **Throttle**: como mucho una vez cada X ms. Ideal para **scroll**, resize, mousemove.

## Combínalo con
- Un **mínimo de caracteres** (p. ej. 2) antes de buscar.
- **Cancelar** la petición anterior con `AbortController` (ver [03](../03-llamadas-duplicadas/)).
- **Caché** de búsquedas ya hechas (si vuelve a escribir lo mismo, respuesta instantánea).

## Archivos
- [`debounce.js`](debounce.js) — función `debounce` y `throttle` en JS puro.
- [`useDebounce.jsx`](useDebounce.jsx) — hook de React + buscador completo.
