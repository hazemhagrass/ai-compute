# Shared PostgreSQL preparation

The AI Model Router defaults to SQLite. Set `AI_MODEL_ROUTER_DATABASE_URL` to a
PostgreSQL URL to select the `router_runtime` schema. The URL should contain
host, port, role and database but no password. The app reads the password from
`config/postgres_password`, which must have mode 600. Start the app from
`apps/ai-model-router`. The PostgreSQL adapter preserves the synchronous
database API and installs all eight tables, indexes, foreign keys and ID
sequences. SQLite remains the default.

Typecheck, lint, build, the 1,001-test SQLite suite, and the 1,001-test
PostgreSQL suite passed. The PostgreSQL run used a 20-second per-test timeout
for the 1,000-insert budget test. A built server started against
`ai_computer_test` without a startup error. PostgreSQL tests use isolated test
schemas derived from each test's temporary SQLite path.

The snapshot copier replaces rows in a transaction, checks each table's count
and SHA-256 content digest, and advances ID sequences. It rejects the live
`data/router.db` path. It was run twice against `ai_computer_test` using a
SQLite online backup, with all eight tables verified each time. The generic
`scripts/copy_sqlite_to_postgres.py` remains a separate snapshot tool and is
not the runtime cutover path.

At a later authorized cutover, stop router writes and run these commands from
`apps/ai-model-router`:

```sh
node -e "const D=require('better-sqlite3'); const d=new D('data/router.db',{readonly:true,fileMustExist:true}); d.backup('data/router-cutover-snapshot.db').then(()=>d.close())"
AI_MODEL_ROUTER_DATABASE_URL=postgres://app_ai_computer@127.0.0.1:55440/ai_computer pnpm db:init
node scripts/copy-router-to-postgres.mjs data/router-cutover-snapshot.db ai_computer --cutover
# Configure the actual service with AI_MODEL_ROUTER_DATABASE_URL=postgres://app_ai_computer@127.0.0.1:55440/ai_computer and restart it.
```

The initialization command installs the schema without starting the app. To
roll back, remove the URL and restart the
service on its original SQLite file. Writes made after cutover require a
reverse copy if they must be retained. The app's built-in backup and restore
features reject PostgreSQL mode; use `pg_dump` and a tested restore process
for ongoing PostgreSQL backups.

## Ollama Router registry

`OLLAMA_ROUTER_BACKEND` defaults to `sqlite`; `postgres` selects real
PostgreSQL through the optional `psycopg[binary]>=3,<4` dependency. The
PostgreSQL store uses the `ollama_registry` schema, including its indexes,
foreign key, and ID sequences. `OLLAMA_ROUTER_DB` remains the SQLite path.
Install the optional driver with `python3 -m pip install 'psycopg[binary]>=3,<4'`
in the router's runtime environment before selecting PostgreSQL.

PostgreSQL configuration uses `OLLAMA_ROUTER_PG_DATABASE`,
`OLLAMA_ROUTER_PG_USER`, `OLLAMA_ROUTER_PG_PASSWORD_FILE`, and optional
`OLLAMA_ROUTER_PG_HOST` (default `127.0.0.1`), `OLLAMA_ROUTER_PG_PORT`
(default `55440`), and `OLLAMA_ROUTER_PG_SCHEMA` (default `ollama_registry`).
The password file must have mode 600. No connection string or secret is logged.

After stopping writes in a future maintenance window, take a SQLite backup
and run this one copy command from `apps/ollama-router` with the PostgreSQL
variables set in the invoking shell:

```sh
python3 scripts/copy_registry_to_postgres.py "$OLLAMA_ROUTER_DB"
```

The script reads SQLite only, requires empty PostgreSQL tables, copies all
three tables in one transaction, compares every row, and advances both ID
sequences. If it fails, leave the runtime on SQLite. The app currently has no
live registry file in this checkout, so no real cutover command is ready.

At a future cutover, set `OLLAMA_ROUTER_BACKEND=postgres` and the PostgreSQL
variables only after the copy and an application smoke check against the
production database. Rollback consists of removing `OLLAMA_ROUTER_BACKEND`
from the runtime environment, restoring the original SQLite registry path,
and restarting only during that future authorized maintenance window. Any
measurements or routes written after cutover need a reverse copy before
rollback if they must be retained. No service configuration was changed here.
