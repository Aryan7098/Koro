"""asyncpg rejects libpq-only URL params (sslmode, channel_binding) that Neon and
Render connection strings carry; asyncpg_url() must strip and translate them."""
from __future__ import annotations

from app.core.db import asyncpg_url


def test_neon_url_with_libpq_params():
    url, args = asyncpg_url(
        "postgresql+asyncpg://u:p@ep-x.neon.tech/koro?sslmode=require&channel_binding=require"
    )
    assert url == "postgresql+asyncpg://u:p@ep-x.neon.tech/koro"
    assert args == {"ssl": "require"}


def test_plain_postgres_scheme_gets_asyncpg_driver():
    url, args = asyncpg_url("postgres://u:p@host:5432/db?application_name=koro")
    assert url == "postgresql+asyncpg://u:p@host:5432/db?application_name=koro"
    assert args == {}


def test_local_dev_url_unchanged():
    local = "postgresql+asyncpg://echostand:echostand@localhost:5433/echostand"
    assert asyncpg_url(local) == (local, {})
