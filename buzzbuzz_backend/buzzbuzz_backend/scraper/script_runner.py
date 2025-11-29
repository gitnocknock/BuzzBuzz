import requests
from selenium import webdriver
from .scraper import scrape_event
from .ai_parser import run_ai_parser  
from .geocode import geocode

driver = webdriver.Chrome()

try:
    scraped_events = scrape_event(driver)
    
    print(f"\nProcessing {len(scraped_events)} events...")
    
    for i, raw_event in enumerate(scraped_events, 1):
        print(f"\n=== Processing Event {i}/{len(scraped_events)} ===")
        
        # Parse with AI
        clean_event = run_ai_parser(raw_event)
        print(f"Cleaned event: {clean_event}")
        
        # Geocode if location exists
        if "event_location" in raw_event:
            coords = geocode(raw_event["event_location"])
            print(f"Coordinates: {coords}")
            
            clean_event['lat'] = coords.get('lat')
            clean_event['lng'] = coords.get('lng')
        
        # Send to your Django backend
        url = "http://127.0.0.1:8000/api/events/create/"  
        response = requests.post(url, json=clean_event)
        
        if response.status_code == 201:
            print(f"✓ Event {i} saved successfully!")
        else:
            print(f"✗ Failed to save event {i}: {response.status_code}")
            print(f"Error: {response.text}")
                
finally:
    driver.quit()
    print("\nDone! Driver closed.")