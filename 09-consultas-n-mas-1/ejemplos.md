# N+1: el problema y la solución en cada stack

Caso: listar 100 posts con el nombre de su autor.

## SQL a mano (Node + pg)

```js
// ❌ N+1 → 101 consultas
const { rows: posts } = await db.query("SELECT * FROM posts LIMIT 100");
for (const post of posts) {
  const { rows } = await db.query("SELECT nombre FROM usuarios WHERE id = $1", [post.autor_id]);
  post.autor = rows[0];
}

// ✅ JOIN → 1 consulta
const { rows } = await db.query(`
  SELECT p.*, u.nombre AS autor_nombre
  FROM posts p
  JOIN usuarios u ON u.id = p.autor_id
  LIMIT 100
`);

// ✅ O dos consultas con IN → 2 consultas
const { rows: posts } = await db.query("SELECT * FROM posts LIMIT 100");
const ids = [...new Set(posts.map((p) => p.autor_id))];
const { rows: autores } = await db.query("SELECT id, nombre FROM usuarios WHERE id = ANY($1)", [ids]);
const porId = new Map(autores.map((a) => [a.id, a]));
posts.forEach((p) => (p.autor = porId.get(p.autor_id)));
```

## Prisma

```js
// ❌
const posts = await prisma.post.findMany({ take: 100 });
for (const p of posts) p.autor = await prisma.usuario.findUnique({ where: { id: p.autorId } });

// ✅
const posts = await prisma.post.findMany({
  take: 100,
  include: { autor: { select: { nombre: true } } },
});
```

## Sequelize

```js
// ✅
const posts = await Post.findAll({ limit: 100, include: [{ model: Usuario, as: "autor", attributes: ["nombre"] }] });
```

## Django

```python
# ❌ cada post.autor dispara una consulta
for post in Post.objects.all()[:100]:
    print(post.autor.nombre)

# ✅ ForeignKey → select_related (JOIN)
for post in Post.objects.select_related("autor")[:100]:
    print(post.autor.nombre)

# ✅ ManyToMany / relaciones inversas → prefetch_related (IN)
Post.objects.prefetch_related("etiquetas")[:100]
```

## Laravel

```php
// ❌
$posts = Post::take(100)->get();
foreach ($posts as $post) echo $post->autor->nombre;

// ✅
$posts = Post::with('autor:id,nombre')->take(100)->get();

// 💡 En AppServiceProvider::boot(), para que falle en desarrollo si hay N+1:
Model::preventLazyLoading(! app()->isProduction());
```

## Rails

```ruby
# ❌
Post.limit(100).each { |p| puts p.autor.nombre }

# ✅
Post.includes(:autor).limit(100).each { |p| puts p.autor.nombre }

# 💡 gem 'bullet' te avisa de N+1 en desarrollo
```
