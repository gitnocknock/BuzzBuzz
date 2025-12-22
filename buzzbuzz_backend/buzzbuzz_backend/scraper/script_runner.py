import requests
import time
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
    def process_event(raw_event):
        print(f"\n Processing Event -> ")
        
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
            print(f"Event saved successfully!")
        else:
            print(f"Failed to save event: {response.status_code}")
            print(f"Error: {response.text}")
    
    def process_club(raw_club):
        clean_club = run_ai_parser_club(client, raw_club)
        print(f"Cleaned club: {clean_club}")
        time.sleep(1.5)
        
        url = "http://127.0.0.1:8000/api/clubs/create/" 
        response = requests.post(url, json=clean_club)
        
        if response.status_code == 201:
            print(f"Club saved successfully!") 
        else:
            print(f"Failed to save club: {response.status_code}")
            print(f"Error: {response.text}")
    
    scrape_event(driver, process_callback=process_event)
    
    scrape_club(driver, process_callback=process_club)

finally:
    driver.quit()
    print("\nDone! Driver closed.")