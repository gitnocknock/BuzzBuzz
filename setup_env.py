#!/usr/bin/env python3
"""Interactive setup for BuzzBuzz API keys.

Asks for your own API keys in the terminal and writes the two .env files
the app needs:

    buzzbuzz_backend/.env    (Django + scraper keys)
    buzzbuzz_frontend/.env   (Mapbox + API URL)

Run it from the repo root:

    python3 setup_env.py

Re-running it is safe: press Enter at any prompt to keep the current value.
The .env files are git-ignored, so your keys never leave your machine.
Uses only the Python standard library, so it works before `pip install`.
"""

import getpass
import os
import secrets
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
BACKEND_ENV = ROOT / "buzzbuzz_backend" / ".env"
FRONTEND_ENV = ROOT / "buzzbuzz_frontend" / ".env"


def read_env(path):
    """Parse an existing KEY=VALUE .env file into a dict (empty if missing)."""
    values = {}
    if path.exists():
        for line in path.read_text().splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, _, value = line.partition("=")
                values[key.strip()] = value.strip().strip('"').strip("'")
    return values


def ask(label, current=None, default=None, secret=False, required=False, hint=None):
    """Prompt for a value. Secrets are typed hidden. Enter keeps current/default."""
    if hint:
        print(f"  {hint}")
    if current:
        shown = f"{current[:4]}…" if secret else current
        suffix = f" [Enter to keep {shown}]"
    elif default:
        suffix = f" [Enter for {default}]"
    elif not required:
        suffix = " [optional, Enter to skip]"
    else:
        suffix = ""

    prompt = f"{label}{suffix}: "
    while True:
        value = (getpass.getpass(prompt) if secret else input(prompt)).strip()
        value = value or current or default or ""
        if value or not required:
            return value
        print("  This one is required.")


def ask_mapbox_token(current):
    while True:
        token = ask(
            "Mapbox public token",
            current=current,
            secret=True,
            required=True,
            hint="Get one at https://account.mapbox.com/access-tokens/ (starts with pk.)",
        )
        if token.startswith("sk."):
            print("  That's a SECRET Mapbox token. The frontend sends this token to every")
            print("  visitor's browser, so use a PUBLIC token (pk.…) instead.")
            current = None
            continue
        if not token.startswith("pk."):
            print("  Warning: Mapbox public tokens usually start with 'pk.'. Saving it anyway.")
        return token


def write_env(path, values, existing):
    """Write values (skipping blanks), keeping any extra keys already in the file."""
    lines = ["# Created by setup_env.py. Contains your private keys: never commit this file."]
    lines += [f"{key}={value}" for key, value in values.items() if value]
    extras = {k: v for k, v in existing.items() if k not in values}
    if extras:
        lines.append("")
        lines.append("# Other settings kept from your previous .env")
        lines += [f"{key}={value}" for key, value in extras.items()]

    fd = os.open(path, os.O_WRONLY | os.O_CREAT | os.O_TRUNC, 0o600)
    with os.fdopen(fd, "w") as f:
        f.write("\n".join(lines) + "\n")
    os.chmod(path, 0o600)  # owner-only, even if the file already existed


def main():
    backend = read_env(BACKEND_ENV)
    frontend = read_env(FRONTEND_ENV)

    print("BuzzBuzz setup: enter your own API keys.")
    print("Key input is hidden while you type or paste. Nothing is saved until the end.\n")

    print("== Map (frontend) ==")
    mapbox_token = ask_mapbox_token(frontend.get("VITE_MAPBOX_TOKEN"))
    api_url = ask(
        "Backend URL",
        current=frontend.get("VITE_API_URL"),
        default="http://127.0.0.1:8000",
    )
    style_key = ask(
        "Mapbox style URL",
        current=frontend.get("STYLE_KEY"),
        hint="e.g. mapbox://styles/your-username/your-style-id",
    )

    print("\n== Scraper (backend) ==")
    print("  Only needed to load event and club data into your database.")
    openai_key = ask(
        "OpenAI API key",
        current=backend.get("OPENAI_API_KEY"),
        secret=True,
        hint="Get one at https://platform.openai.com/api-keys",
    )
    positionstack_key = ask(
        "PositionStack access key",
        current=backend.get("POSITIONSTACK_KEY"),
        secret=True,
        hint="Get one at https://positionstack.com",
    )

    django_secret = backend.get("DJANGO_SECRET_KEY")
    if not django_secret:
        django_secret = secrets.token_urlsafe(50)
        print("\nGenerated a new random Django secret key.")

    write_env(
        BACKEND_ENV,
        {
            "DJANGO_SECRET_KEY": django_secret,
            "DJANGO_DEBUG": backend.get("DJANGO_DEBUG", "True"),
            "OPENAI_API_KEY": openai_key,
            "POSITIONSTACK_KEY": positionstack_key,
        },
        backend,
    )
    write_env(
        FRONTEND_ENV,
        {
            "VITE_MAPBOX_TOKEN": mapbox_token,
            "VITE_API_URL": api_url,
            "STYLE_KEY": style_key,
        },
        frontend,
    )

    print(f"\nSaved {BACKEND_ENV.relative_to(ROOT)} and {FRONTEND_ENV.relative_to(ROOT)}.")
    if not (openai_key and positionstack_key):
        print("Scraper keys were skipped. Run this again whenever you want to add them.")
    print("Next: follow 'Getting started' in the README to run the backend and frontend.")


if __name__ == "__main__":
    try:
        main()
    except (KeyboardInterrupt, EOFError):
        print("\nSetup cancelled. No files were changed.")
        sys.exit(1)
