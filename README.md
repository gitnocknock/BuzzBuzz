# BuzzBuzz

**Find your Swarm.** BuzzBuzz is an interactive campus map for Georgia Tech that shows what's happening on campus today and helps students discover clubs.

## What it is

Georgia Tech lists hundreds of student organizations and events on GT Engage, but browsing them as a long list makes it hard to see what's happening *right now* and *where*. BuzzBuzz scrapes that information, cleans it up with an LLM, geocodes each event to a campus building, and puts it on a map of campus.

**Features**

- **Live campus map**: a Mapbox map locked to Georgia Tech's campus bounds, with a pin at each event's location.
- **Events dashboard**: search events, filter by category, and jump the map to an event's location. Add any event to Google Calendar in one click.
- **Clubs dashboard**: browse 700+ student organizations with their description, dues, time commitment, meeting format, and contact info.
- **Smart categorization**: every event and club is tagged as Academic, Social, Creative, Sports, and/or Cultural.
- **Search and pagination**: debounced server-side search and client-side pagination keep the UI responsive and the API load light.

## Architecture

BuzzBuzz has three parts: a **scraper pipeline** that collects and cleans data, a **Django REST API** that stores and serves it, and a **React frontend** that displays it.

```mermaid
flowchart LR
    subgraph Pipeline["Scraper pipeline (Python)"]
        A["GT Engage<br/>events and orgs pages"] -->|Selenium| B[Raw page text]
        B -->|OpenAI| C["Clean JSON<br/>+ categories"]
        B -->|event location| D{"Known GT<br/>building?"}
        D -->|yes| E[Street address]
        D -->|no| F[OpenAI address cleanup] --> E
        E -->|PositionStack| G[lat / lng]
    end

    C -->|POST| H[Django REST API]
    G -->|POST| H
    H <--> I[(SQLite)]
    H -->|"GET /api/events, /api/clubs"| J[React + Vite frontend]
    J --> K[Mapbox GL map]
```

1. **Scrape.** `script_runner.py` drives Chrome with Selenium through GT Engage. The event scraper only keeps events that start today, so it's designed to run once a day. The club scraper clicks "Load More" until it has the full directory, then visits each club page.
2. **Clean.** Raw text goes to the OpenAI API, which returns strict JSON: normalized dates (ISO 8601), cleaned descriptions, and categories.
3. **Geocode.** Event locations are first matched against a hand-built table of Georgia Tech buildings (`gt_buildings.py`). Anything unknown gets cleaned up by the LLM, then turned into coordinates by the PositionStack API.
4. **Store.** The pipeline POSTs each record to the Django API, which saves it in SQLite. Records that were already scraped are skipped.
5. **Display.** The React app fetches events and clubs from the API and renders them on the map and in the dashboards.

### API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/events/?search=` | List events. Searches name, description, and club name. |
| `POST` | `/api/events/create/` | Create an event. The club is matched or created by name. |
| `GET` | `/api/clubs/?search=` | List clubs. Searches name and description. |
| `POST` | `/api/clubs/create/` | Create a club. |
| — | `/admin/` | Django admin for managing data by hand. |

### Project structure

```
BuzzBuzz/
├── buzzbuzz_backend/              # Django project
│   ├── buzzbuzz_backend/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── scraper/               # Data pipeline
│   │       ├── script_runner.py   # Entry point: scrape → clean → geocode → POST
│   │       ├── scraper_events.py  # Selenium scraper for GT Engage events
│   │       ├── scraper_clubs.py   # Selenium scraper for GT Engage organizations
│   │       ├── ai_parser.py       # LLM cleanup for events
│   │       ├── ai_parser_clubs.py # LLM cleanup for clubs
│   │       ├── geocode.py         # Building lookup → PositionStack
│   │       └── gt_buildings.py    # Georgia Tech building → address table
│   ├── events/                    # Django app: models, serializers, views
│   └── requirements.txt
├── buzzbuzz_frontend/             # React + TypeScript + Vite
│   └── src/
│       ├── App.tsx
│       └── components/            # Map, HoverBar, About, Events/Clubs dashboards
└── setup_env.py                   # Interactive API key setup
```

## Dependencies

**Frontend** (`buzzbuzz_frontend/package.json`)

| Package | Purpose |
| --- | --- |
| React 19 + TypeScript | UI |
| Vite 7 | Dev server and build |
| Tailwind CSS 4 | Styling |
| Mapbox GL JS 3 | Interactive campus map |
| calendar-link | "Add to Google Calendar" links |
| react-icons | Icons |
| DOMPurify | HTML sanitization helper (`src/utlis.ts`) |

**Backend** (`buzzbuzz_backend/requirements.txt`)

| Package | Purpose |
| --- | --- |
| Django 5 | Web framework and ORM (SQLite) |
| Django REST Framework | REST API and search filtering |
| django-cors-headers | Lets the frontend call the API |
| python-dotenv | Loads secrets from `.env` |
| Selenium 4 | Browser automation for scraping (needs Google Chrome) |
| openai | LLM cleanup and categorization |
| requests | HTTP calls to PositionStack and the local API |

**External services** (each needs your own API key)

- [Mapbox](https://www.mapbox.com/) for map tiles and styles
- [OpenAI](https://platform.openai.com/) for cleaning scraped data
- [PositionStack](https://positionstack.com/) for geocoding addresses

## Getting started

### Prerequisites

- Python 3.10+
- Node.js 20.19+
- Google Chrome (only needed to run the scraper)
- Your own API keys for Mapbox, OpenAI, and PositionStack (see [API keys](#1-api-keys))

### 1. API keys

BuzzBuzz doesn't ship with any API keys, so you need to bring your own. From the repo root, run:

```bash
python3 setup_env.py
```

The script asks for each key in the terminal, keeping your typing hidden, and writes `buzzbuzz_backend/.env` and `buzzbuzz_frontend/.env` for you. It also generates a Django secret key. Re-run it any time to change a key; press Enter to keep a value as it is.

| Key | Where to get it | Needed for |
| --- | --- | --- |
| Mapbox public token (`pk.…`) | [account.mapbox.com/access-tokens](https://account.mapbox.com/access-tokens/) | The map (required) |
| OpenAI API key | [platform.openai.com/api-keys](https://platform.openai.com/api-keys) | Running the scraper |
| PositionStack access key | [positionstack.com](https://positionstack.com) | Running the scraper |

If you'd rather set things up by hand, copy each `.env.example` to `.env` and fill it in.

### 2. Backend

```bash
cd buzzbuzz_backend
python -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt

python manage.py migrate
python manage.py createsuperuser  # optional, for /admin
python manage.py runserver        # http://127.0.0.1:8000
```

### 3. Frontend

```bash
cd buzzbuzz_frontend
npm install
npm run dev                       # http://localhost:5173
```

### 4. Load data

A fresh database is empty. With the backend running, run the scraper from `buzzbuzz_backend/`:

```bash
python -m buzzbuzz_backend.scraper.script_runner
```

Choose which scrapers run (events, clubs, or both) at the bottom of `script_runner.py`. Since the event scraper only collects today's events, schedule it to run daily, for example with `cron`.

### Environment variables

`setup_env.py` writes these for you. The real `.env` files are git-ignored and must never be committed.

| File | Variable | Description |
| --- | --- | --- |
| `buzzbuzz_backend/.env` | `DJANGO_SECRET_KEY` | Django secret key. Required when `DJANGO_DEBUG=False`. |
| | `DJANGO_DEBUG` | `True` for local development, `False` in production |
| | `OPENAI_API_KEY` | OpenAI key for the scraper pipeline |
| | `POSITIONSTACK_KEY` | PositionStack key for geocoding |
| `buzzbuzz_frontend/.env` | `VITE_MAPBOX_TOKEN` | Public Mapbox token (`pk.…`) |
| | `VITE_API_URL` | Backend URL, e.g. `http://127.0.0.1:8000` |
| | `STYLE_KEY` | Mapbox style URL |

> Anything prefixed `VITE_` is bundled into the frontend and visible to anyone who loads the site. Only put public tokens there, and restrict your Mapbox token to your domain.

### Before deploying publicly

- Set `DJANGO_DEBUG=False`, set a strong `DJANGO_SECRET_KEY`, and fill in `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS` in `settings.py`.
- The `/create/` endpoints are unauthenticated so the local scraper can write to them. Add authentication or disable them before exposing the API to the internet.

## Disclaimer

BuzzBuzz is a student project. It is not affiliated with or endorsed by the Georgia Institute of Technology. Event and club information comes from listings published on [GT Engage]([url](https://gatech.campuslabs.com/engage/)).
