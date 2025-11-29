import requests
import os
from dotenv import load_dotenv

load_dotenv()
POSITIONSTACK_KEY = os.getenv("POSITIONSTACK_KEY")

def geocode(address):
    url = "http://api.positionstack.com/v1/forward"
    params = {
        "access_key": POSITIONSTACK_KEY,
        "query": address,
        "limit": 1
    }

    response = requests.get(url, params=params).json()

    if "data" not in response or len(response["data"]) == 0:
        return None

    result = response["data"][0]
    return {
        "lat": result["latitude"],
        "lng": result["longitude"]
    }
