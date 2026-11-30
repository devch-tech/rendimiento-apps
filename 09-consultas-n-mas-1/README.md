# 09 · Corregir consultas N+1

El problema N+1 es uno de los **asesinos silenciosos** del rendimiento. En desarrollo, con 5 filas, no lo notas. En producción, con 500, tu endpoint tarda segundos.

## Qué es
Haces **1 consulta** para traer una lista, y luego **N consultas más** (una por cada elemento) para traer sus datos relacionados.

```
SELECT * FROM posts LIMIT 100;            -- 1 consulta
SELECT * FROM usuarios WHERE id = 1;      -- +1
SELECT * FROM usuarios WHERE id = 2;      -- +1
...                                        -- +100 en total = 101 consultas 😱
```

## Cómo detectarlo
- Activa el **log de consultas** de tu ORM en desarrollo y busca consultas repetidas.
- Herramientas: Prisma (`log: ['query']`), Django Debug Toolbar, Laravel Debugbar / `preventLazyLoading()`, Rails Bullet, Sentry / Datadog (detectan N+1 automáticamente).
- Pista: un endpoint que tarda proporcionalmente al número de elementos que devuelve.

## Cómo arreglarlo
1. **JOIN** en una sola consulta.
2. **Carga anticipada** (*eager loading*) del ORM: `include`, `with`, `select_related`, `prefetch_related`, `includes`…
3. **Una consulta con `IN (...)`** para todos los IDs a la vez.
4. En GraphQL: **DataLoader**, que agrupa las peticiones automáticamente.

## Archivos
- [`ejemplos.md`](ejemplos.md) — el mismo problema y su solución en SQL, Prisma, Sequelize, Django, Laravel y Rails.
- [`dataloader.js`](dataloader.js) — cómo resolverlo en GraphQL.
