# Aprende a programar

Manuales paso a paso, en español, para aprender a programar haciendo tareas reales.

**Sitio web:** https://cswni.github.io/training-programming/

## Manuales

| Manual | Sistema |
| --- | --- |
| [Crea y configura tus llaves SSH en GitHub](https://cswni.github.io/training-programming/manuales/llaves-ssh-github/) | Linux Mint |

## Agregar un manual

Cada manual es un *artifact*: una sola página HTML con sus estilos, dibujos y código dentro, sin compilación.

1. Copia `manuales/llaves-ssh-github/` a `manuales/nombre-del-manual/` y edita su `index.html`. Cambia también `STORAGE_KEY`, `MANUAL` y las preguntas del quiz.
   Agrega la clave de respuestas a `servicio/quizzes.js` con los mismos ids y vuelve a publicar el servicio.
2. Agrega el manual a la sección «Manuales» de `index.html` y a la tabla de arriba.
3. Haz push a `main`. GitHub Pages publica los cambios solo y, si el manual es nuevo, se avisa en Slack.

Para verlo antes de publicar:

```bash
python3 -m http.server 8000
```

### Aviso en Slack

El workflow `avisar-slack.yml` publica el enlace de cada manual nuevo cuando su página ya está en línea. Corregir un manual existente no genera aviso. Necesita el secreto `SLACK_WEBHOOK_URL` del repositorio, con un *incoming webhook* del canal.

Para anunciar un manual a mano: **Actions → Avisar en Slack de un manual nuevo → Run workflow**.

## Progresos y quiz

Cada manual termina con un quiz de lectura. El servicio de `servicio/` (un Worker de Cloudflare con una base de datos D1) corrige las respuestas, guarda los progresos y envía el resultado a Slack. El webhook es un secreto del Worker: nunca aparece en la página.

- `progresos`: pasos marcados por cada alumno en cada manual.
- `intentos`: cada envío del quiz, con sus respuestas y aciertos.

```bash
node --test servicio/worker.test.mjs   # pruebas (Node 22.13 o posterior)
cd servicio
npx wrangler deploy                    # publicar cambios
npx wrangler secret put SLACK_WEBHOOK_URL
npx wrangler d1 execute manuales-aprender --remote --command "SELECT nombre, manual, aciertos, total, creado FROM intentos ORDER BY creado DESC LIMIT 20"
```
