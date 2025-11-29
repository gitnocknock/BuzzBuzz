import os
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
    Convert this scraped event into clean JSON.
    ONLY return valid JSON that matches these exact keys:
    - event_name
    - start_date
    - end_date
    - time_start
    - time_end
    - desc
    - club

    event_name: "{name}"
    start_date: "{start}"
    end_date: "{end}"
    time_start: "{start}"
    time_end: "{end}"
    desc: "{desc}"
    club: "{club}"
    """

    response = client.responses.create(
        model="gpt-5-nano",
        input=prompt,
    )

    return response.output_text
