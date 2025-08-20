# A squid indexing the mSOL token

Small indexer that keeps track of mSOL transfers and balances on Solana. Currently starts at slot 317617480 (Feb 1 2025), so any balances created before that and not updated since then will be missing.

Requires NodeJS 20+, Docker, Git.

Run it with
```bash
git clone https://github.com/abernatskiy/msol-squid
cd msol-squid
npm ci
docker compose up -d
npm run build
npx squid-typeorm-migration apply
node -r dotenv/config lib/main.js
``` 
The last command will block the terminal and start printing some ingestion updates. You can take a look at the data it delivers in a separate terminal via `psql`:
```bash
PGPASSWORD="postgres" psql -h localhost -d squid -U postgres -p 23798
```
or you can start the GraphQL server with
```bash
npx squid-graphql-server
```
and view the [GraphiQL console in the browser](http://localhost:4350/graphql).