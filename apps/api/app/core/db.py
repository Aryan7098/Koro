from __future__ import annotations

from collections.abc import AsyncGenerator
from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import settings

# libpq-only query params that asyncpg.connect() rejects with a TypeError.
# Neon / Render connection strings carry them, and DEPLOY.md says to add sslmode.
_LIBPQ_ONLY = {"sslmode", "channel_binding"}


def asyncpg_url(url: str) -> tuple[str, dict]:
    """Make a pasted Postgres URL safe for asyncpg: force the asyncpg driver,
    drop libpq-only params, and pass sslmode on as asyncpg's `ssl` argument."""
    parts = urlsplit(url)
    scheme = "postgresql+asyncpg" if parts.scheme in ("postgres", "postgresql") else parts.scheme
    query = dict(parse_qsl(parts.query))
    kept = {k: v for k, v in query.items() if k not in _LIBPQ_ONLY}
    connect_args = {"ssl": query["sslmode"]} if "sslmode" in query else {}
    return urlunsplit(parts._replace(scheme=scheme, query=urlencode(kept))), connect_args


_url, _connect_args = asyncpg_url(settings.database_url)

engine = create_async_engine(
    _url,
    connect_args=_connect_args,
    echo=False,
    pool_pre_ping=True,
    pool_size=10,
    max_overflow=20,
)

SessionLocal = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)


async def get_session() -> AsyncGenerator[AsyncSession, None]:
    async with SessionLocal() as session:
        yield session
