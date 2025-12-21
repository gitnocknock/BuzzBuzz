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
    location = raw["event_location"]

    prompt = f"""
    Convert this scraped event into clean JSON with EXACT date/time formats.
    CRITICAL: Follow these formats exactly:
    - start_date: YYYY-MM-DD. (example: 12-11-2025)
    - end_date: YYYY-MM-DD. (example: 12-06-2025)
    - time_start: Return times in 12-hour format
    - time_end: Return times in 12-hour format
    - event_name: string
    - desc: string
    - club: string (club name)
    - event_location: string (location of the event)
    - event_category: array of strings
    - startDateTime: string
    - endDateTime: string

    Return a SINGLE JSON OBJECT, NOT an array. Do NOT wrap the object in square brackets []

    ENSURE TO FOLLOW THESE RULES: 
    1. Ensure all text is human-readable with proper spacing and punctuation
    2. Remove special Unicode characters that aren't standard punctuation
    3. Fix broken sentences or incomplete text
    4. Categorize the event based on the description. Select ALL applicable categories from: 'Academic', 'Social', 'Creative', 'Sports', 'Cultural'. 
    Return as an ARRAY. A event can have multiple categories BUT ENSURE IT MATCHES THE EVENT. Must return 1 or More, NO LESS THAN ONE.
    5. Convert startDateTime and endDateTime to ISO 8601 format (YYYY-MM-DDTHH:MM:SS).   
    
    LOCATION RULE:
    - Keep event_location EXACTLY as provided - do not add city, state, or extra words

    Parse this data and convert to the correct formats:
    event_name: "{name}"
    start_date: "{start}"
    end_date: "{end}"
    desc: "{desc}"
    club: "{club}"
    event_location: "{location}"
    event_category: "Pick from the list"
    startDateTime: "Follow rule 5"
    endDateTime: "Follow rule 5"
    
    Return ONLY valid JSON with these exact keys and proper date/time formats.
    """

    response = client.responses.create(
        model="gpt-5-nano",
        input=prompt,
    )

    raw_json_string = response.output_text
    return json.loads(raw_json_string)