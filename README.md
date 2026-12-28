# Portfolio: Lukas Budi Saleh

Static site, no build step. Everything that gets published is in `site/`; upload that folder to any static host.

- `site/index.html`: text and sections
- `site/app.js`: moving name, 3D screenshots, offline mode, experience data
- `site/style.css`: colours and layout (colours are at the top)
- `node serve.mjs`: preview at http://localhost:4180

## Deploy with Docker

```
docker compose up -d --build
```

The site runs at http://localhost:8080. To use another port, copy `.env.example` to `.env` and change `PORT`. After editing anything in `site/`, run the same command again. Put your HTTPS proxy or tunnel in front of that port: offline mode needs HTTPS (or localhost).
