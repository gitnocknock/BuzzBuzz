import os
import json  # ← ADD THIS IMPORT
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)


def run_ai_parser(client, raw):
    desc = raw["desc"]
    name = raw["event_name"]
    start = raw["start_date"]
    end = raw["end_date"]
    club = raw["club_name"]

    prompt = f"""
    Convert this scraped event into clean JSON with EXACT date/time formats.
    CRITICAL: Follow these formats exactly:
    - start_date: YYYY-MM-DD (example: 2025-11-03)
    - end_date: YYYY-MM-DD (example: 2025-12-06)
    - time_start: HH:MM:SS in 24-hour format (example: 19:00:00 for 7 PM)
    - time_end: HH:MM:SS in 24-hour format (example: 21:00:00 for 9 PM)
    - event_name: string
    - desc: string
    - club: string (club name)
    
    Parse this data and convert to the correct formats:
    event_name: "{name}"
    start_date: "{start}"
    end_date: "{end}"
    desc: "{desc}"
    club: "{club}"
    
    Return ONLY valid JSON with these exact keys and proper date/time formats.
    """

    response = client.responses.create(
        model="gpt-5-nano",
        input=prompt,
    )

    return json.loads(response.output_text)