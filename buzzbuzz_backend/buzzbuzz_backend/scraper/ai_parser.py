import os
import json  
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

    # Need to change some of the logic: change timing format display also add contact email stuff
    prompt = f"""
    Convert this scraped event into clean JSON with EXACT date/time formats.
    CRITICAL: Follow these formats exactly:
    - start_date: YYYY-MM-DD (example: 12-11-2025)
    - end_date: YYYY-MM-DD (example: 12-06-2025)
    - time_start: 12-hour format (example: 8:00 PM/AM)
    - time_end: 12-hour format (example: 7:00 PM/AM)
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