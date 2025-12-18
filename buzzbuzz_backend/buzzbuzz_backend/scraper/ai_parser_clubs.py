import os
import json  
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)


def run_ai_parser_club(client, raw):
    club_name = raw["club_name"]
    about = raw["about"]
    dues = raw["dues"]
    time_commitment = raw["time_commitment"]
    meeting_time = raw["meeting_time"]
    contact_email = raw["contact_email"]
    club_url = raw["club_url"]

    prompt = f"""
    You are a data formatting assistant. Your ONLY job is to convert scraped club information into valid JSON format.

    CRITICAL RULES:
    1. You MUST respond with ONLY valid JSON - no markdown, no code blocks, no explanations, no preamble
    2. Do NOT wrap the JSON in ```json``` or ``` backticks
    3. Do NOT add any text before or after the JSON
    4. If a field is missing or None, use null (not "None", not "N/A")
    5. All string values must use double quotes, not single quotes
    6. Ensure proper JSON structure with commas between items
    7. Ensure all text is human-readable with proper spacing and punctuation
    8. Remove special Unicode characters that aren't standard punctuation
    9. Fix broken sentences or incomplete text
    10. For contact_email, remove any "E: " or "Email: " prefix - only return the email address itself

    THIS IS THE FOLLOWING DATA YOU MUST CONVERT INTO JSON: 
    club_name: "{club_name}"
    about: "{about}"
    dues: "{dues}"
    time_commitment: "{time_commitment}"
    club: "{meeting_time}"
    contact_email: "{contact_email}"
    url: "{club_url}"

    DO NOT include any explanation, markdown formatting, or additional text.
    """

    response = client.responses.create(
        model="gpt-5-nano",
        input=prompt,
    )

    return json.loads(response.output_text)