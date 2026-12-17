# Shared PostgreSQL preparation

AI Model Router uses `apps/ai-model-router/data/router.db` by default and has
84 direct synchronous SQLite calls. Ollama Router separately uses a SQLite
registry (`OLLAMA_ROUTER_DB`, default `router.db`); no live registry file was
found in its app directory. The Model Router SQLite file is 573,440 bytes.

`scripts/copy_sqlite_to_postgres.py` opens SQLite read-only, requires an empty
destination, copies all user tables, and verifies each row count. It copied the
live Model Router data into `ai_computer_test`: providers 297, models 25,
tasks 16, settings 4, recommendations 546, usage_events 1, subscriptions 0,
provider_keys 560. The copy is a data snapshot: it does not reproduce indexes,
foreign keys, defaults, or the SQLite synchronous API. A real PostgreSQL
adapter is required before this can be a cutover path. SQLite stays active.
