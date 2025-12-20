import requests
import os
from dotenv import load_dotenv, find_dotenv
from openai import OpenAI
import json
from .gt_buildings import get_building_address


load_dotenv(find_dotenv())
POSITIONSTACK_KEY = os.getenv("POSITIONSTACK_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)


def ai_address(client, address):
    prompt = f"""
    You are an expert address standardization assistant. Your task is to convert scraped, messy, or unstructured address data into clean, properly formatted addresses suitable for the PositionStack geocoding API.

    IMPORTANT: If this looks like a Georgia Tech campus building name, convert it to a full street address in Atlanta, GA 30332.

    Follow these rules:
    1. Extract and format addresses in this order: Street Address, City, State/Province, Postal Code, Country
    2. Remove any HTML tags, extra whitespace, special characters, or formatting artifacts
    3. Standardize abbreviations (St. for Street, Ave. for Avenue, etc.)
    4. Separate address components with commas
    5. Ensure proper capitalization
    6. Remove business names, phone numbers, or other non-address information
    7. If country is USA, use full state names or standard 2-letter codes
    8. Return ONLY the cleaned address, nothing else
    9. If the address is incomplete or invalid, return "404 NOT FOUND"

    Output format: Street Address, City, State ZIP, Country
    Example: 123 Main St, Los Angeles, CA 90001, USA

    THIS IS THE SCRAPED ADDRESS TO FIX/TOUCH-UP FOLLOWING AFOREMENTIONED RULES: 
    scrapped_address = {address}
    """

    response = client.responses.create(
        model="gpt-5-nano",
        input=prompt,
    )
    return response.output_text


def geocode(address):
    url = "http://api.positionstack.com/v1/forward"

    # First, check if it's a known Georgia Tech building
    building_address = get_building_address(address)
    if building_address:
        clean_address = building_address
        print(f"Found GT building: {address} -> {clean_address}")
    else:
        # Fall back to AI for address cleaning
        clean_address = ai_address(client, address)
        if not clean_address:
            return None

    params = {
        "access_key": POSITIONSTACK_KEY,
        "query": clean_address,
        "limit": 1,
    }

    response = requests.get(url, params=params).json()

    if "data" not in response or len(response["data"]) == 0:
        return None

    result = response["data"][0]
    return {
        "lat": result["latitude"],
        "lng": result["longitude"]
    }
