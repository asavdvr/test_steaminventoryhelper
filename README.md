Запуск:
docker compose up -d
npm i
npm start

Списать 100 у юзера 1 (PowerShell):
curl.exe -X POST http://localhost:3000/users/1/debit -H "Content-Type: application/json" -d "{\"amount\": 100}"

.env из .env.example. Схема и сиды — миграции в src/migrations, на старте применяются сами. Руками: `npm run migrate`.
