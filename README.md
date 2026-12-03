# DevOps KT3 — Node.js + CI/CD Pipeline

## Описание
Простое Express-приложение с двумя маршрутами (`/` -> `"KT3 App"`, `/health` -> `{ "status": "ok" }`), тестами на Jest, линтером ESLint, Docker-образом и полным CI/CD пайплайном в GitHub Actions (`lint` -> `test` с PostgreSQL -> `build-and-push` в `ghcr.io`).

## Локальный запуск
```bash
npm install
npm run lint
npm test
npm start
```

## Docker
```bash
docker build -t devops-kt3 .
docker run -d -p 3000:3000 devops-kt3
```

