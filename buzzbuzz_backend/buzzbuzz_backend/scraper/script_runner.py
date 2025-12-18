import requests
from selenium import webdriver
from .scraper_events import scrape_event
from .scraper_clubs import scrape_club
from .ai_parser import run_ai_parser
from .ai_parser_clubs import run_ai_parser_club
from .geocode import geocode
from dotenv import load_dotenv
from openai import OpenAI
import os

load_dotenv()
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=OPENAI_API_KEY)

driver = webdriver.Chrome()

try:
    scraped_events = scrape_event(driver)
    print(f"\nProcessing {len(scraped_events)} events...")
    
    for i, raw_event in enumerate(scraped_events, 1):
        print(f"\n=== Processing Event {i}/{len(scraped_events)} ===")
        
        clean_event = run_ai_parser(client, raw_event)
        print(f"Cleaned event: {clean_event}")
        
        if "event_location" in raw_event:
            coords = geocode(raw_event["event_location"])
            
            if coords:  
                print(f"Coordinates: {coords}")
                clean_event['lat'] = coords.get('lat')
                clean_event['lng'] = coords.get('lng')
            else:
                print("Geocoding failed - no coordinates found")
                clean_event['lat'] = None
                clean_event['lng'] = None
        
        url = "http://127.0.0.1:8000/api/events/create/"
        response = requests.post(url, json=clean_event)
        
        if response.status_code == 201:
            print(f"Event {i} saved successfully!")
        else:
            print(f"Failed to save event {i}: {response.status_code}")
            print(f"Error: {response.text}")
    
    scraped_clubs = scrape_club(driver)
    print(f"\n\nProcessing {len(scraped_clubs)} clubs...")
    
    for j, raw_club in enumerate(scraped_clubs, 1):  
        print(f"\n=== Processing Club {j}/{len(scraped_clubs)} ===")
        
        clean_club = run_ai_parser_club(client, raw_club)
        print(f"Cleaned club: {clean_club}")
        
        url = "http://127.0.0.1:8000/api/events/clubs/create/" 
        response = requests.post(url, json=clean_club)
        
        if response.status_code == 201:
            print(f"Club {j} saved successfully!") 
        else:
            print(f"Failed to save club {j}: {response.status_code}")
            print(f"Error: {response.text}")

finally:
    driver.quit()
    print("\n Done! Driver closed.")