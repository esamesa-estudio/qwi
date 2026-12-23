# Qwi · Prototipo web

Prototipo navegable de la nueva web de Qwi. Son páginas HTML estáticas: no hay que instalar ni compilar nada.

## Páginas

| Página | Archivo |
| --- | --- |
| Home | `index.html` |
| Mailuna | `mailuna.html` |
| Kumu | `kumu.html` |

Funcionan los enlaces entre estas tres páginas y las anclas dentro de cada una. El resto de enlaces (Olai, Hiki, Servicios, Casos de éxito, Nosotros, Contacto…) se ven, pero están desactivados porque esas páginas no forman parte de esta entrega.

## Verlo en local

Abre `index.html` en el navegador. Si prefieres un servidor local:

```bash
python3 -m http.server 8000
```

y entra en http://localhost:8000.

## Publicarlo con GitHub Pages

1. En el repositorio, ve a **Settings → Pages**.
2. En **Source**, elige **Deploy from a branch**.
3. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.

## Estructura

```
index.html · mailuna.html · kumu.html   Cada página incluye sus estilos y casi todo su código
js/                                     Código compartido y figuras de «El reto»
img/                                    Imágenes, ilustraciones y vídeo
```

## Notas

- Los datos de red, los valores y los códigos de centro son de ejemplo.
- En Kumu, la pantalla de «La plataforma» es una recreación.
- Hay textos pendientes de cliente, como el caso de éxito y el plazo de implantación de Kumu.
- Las páginas llevan `noindex` para que los buscadores no las indexen. Para una web pública definitiva, quita la etiqueta `<meta name="robots" content="noindex">`.
- Para reactivar un enlace, añade su `href` y quita `aria-disabled="true"`.
