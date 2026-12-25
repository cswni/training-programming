# Aprende a programar

Manuales paso a paso, en español, para aprender a programar haciendo tareas reales.

**Sitio web:** https://cswni.github.io/training-programming/

## Manuales

| Manual | Sistema |
| --- | --- |
| [Crea y configura tus llaves SSH en GitHub](https://cswni.github.io/training-programming/manuales/llaves-ssh-github/) | Linux Mint |

## Agregar un manual

Cada manual es un *artifact*: una sola página HTML con sus estilos, dibujos y código dentro, sin compilación.

1. Copia `manuales/llaves-ssh-github/` a `manuales/nombre-del-manual/` y edita su `index.html`. Cambia también `STORAGE_KEY`, que guarda el avance del lector.
2. Agrega el manual a la sección «Manuales» de `index.html` y a la tabla de arriba.
3. Haz push a `main`. GitHub Pages publica los cambios solo.

Para verlo antes de publicar:

```bash
python3 -m http.server 8000
```
