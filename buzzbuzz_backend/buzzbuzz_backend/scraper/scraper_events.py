from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from datetime import datetime
import time
import requests

def scrape_event(driver, process_callback=None):
    """
    Scrape events and optionally process each one immediately via callback.
    
    Args:
        driver: Selenium WebDriver instance
        process_callback: Optional function to call with each event_data as it's scraped
                         If provided, returns count of processed events
                         If None, returns list of all events (original behavior)
    """
    driver.get("https://gatech.campuslabs.com/engage/events")
    time.sleep(2)
    
    driver.execute_script("window.scrollTo(0, document.body.scrollHeight);")
    time.sleep(2)
    
    today = datetime.now()
    events_clicked = 0
    scraped_events = []
    processed_count = 0

    event_links = driver.find_elements(By.CSS_SELECTOR, "#event-discovery-list a")
    
    for i in range(len(event_links)):
        try:
            event_links = driver.find_elements(By.CSS_SELECTOR, "#event-discovery-list a")
            link = event_links[i]
        
            print(f"=== Event {i+1}/{len(event_links)} ===")
        
            link.click()
            time.sleep(3)  
            page_text = driver.find_element(By.TAG_NAME, "body").text

            try:
                response = requests.get("http://127.0.0.1:8000/api/events/")
                event_response = response.json()
                existing_events = {event['event_name'] for event in event_response}
            except:
                existing_events = set()
                print("Didn't work.\n")

            if "Date and Time" in page_text:
                try:
                    date_section = driver.find_element(By.XPATH, "//strong[contains(text(), 'Date and Time')]")
                    parent = date_section.find_element(By.XPATH, "..")

                    event_section = driver.find_element(By.XPATH, "//strong[contains(text(), 'Location')]")
                    parent_location = event_section.find_element(By.XPATH, "..")
                    pTag_location = parent_location.find_elements(By.XPATH, ".//p")
                    event_location = " ".join([p.text for p in pTag_location])

                    title_section = driver.find_element(By.TAG_NAME, "h1")
                    date_text = parent.text

                    club_section = driver.find_element(By.XPATH, "//h2[contains(text(), 'Host Organization')]")
                    parent_club_name = club_section.find_element(By.XPATH, "..")
                    club_heading = parent_club_name.find_element(By.XPATH, ".//h3")
                    print(club_heading.text)

                    event_dates = []
                    lines = date_text.split("\n")

                    desc_text = ""
                    try:
                        desc = driver.find_element(By.CLASS_NAME, "DescriptionText")
                        desc_text = desc.text
                        print("\nDesc: " + desc_text + "\n")
                    except:
                        print("Not found desc :(")

                    try:
                        print("Event Location: " + event_location + "\n")
                    except:
                        print("Not found location :((")

                    try:
                        print("Title section: " + title_section.text + "\n")
                    except:
                        print("Not found title ;<")
                
                    try:
                        print("Club heading: " + club_heading.text + "\n")
                    except:
                        print("Not found club name :<")
                
                    for line in lines:
                        if " at " in line and any(month in line for month in ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]):
                            date_part = line.split(" at ")[0]
                            date_without_day = ", ".join(date_part.split(", ")[1:])
                            event_date = datetime.strptime(date_without_day, "%B %d %Y")
                            event_dates.append((line, event_date))
                
                    if len(event_dates) >= 2:
                        start_text, start_date = event_dates[0]
                        end_text, end_date = event_dates[1]
                        print(f"Start: {start_text}")
                        print(f"End: {end_text}" + "\n")
                    elif len(event_dates) == 1:
                        start_text, start_date = event_dates[0]
                        end_text = start_text
                        end_date = start_date  
                        print(f"Single date event: {start_text}")
                    else:
                        print("No dates found")
                        driver.back()
                        time.sleep(2)
                        continue

                    if title_section.text in existing_events:
                        print("Skipping this event since it already exists.\n")
                        driver.back()
                        time.sleep(2)
                        continue
            
                    if today.date() == start_date.date():
                        print(f"Happens during the time frame.")
                        events_clicked += 1
                        
                        event_data = {
                            "desc": desc_text,
                            "event_location": event_location,
                            "event_name": title_section.text,
                            "club_name": club_heading.text,
                            "start_date": start_text,
                            "end_date": end_text,
                        }
                        
                        if process_callback:
                            try:
                                process_callback(event_data)
                                processed_count += 1
                                print(f"Successfully processed event: {title_section.text}")
                            except Exception as e:
                                print(f"Error processing event {title_section.text}: {e}")
                        else:
                            scraped_events.append(event_data)
                    else:
                        print(f"X Event starts on {start_date.strftime('%B %d')} - outside day range. Stopping.")
                        driver.back()
                        time.sleep(2)
                        continue
                        
                except Exception as e:
                    print(f"Error parsing date: {e}")
            else:
                print("Date and time not found")
        
            driver.back()
            time.sleep(2)
        
        except Exception as e:
            print(f"Error on event {i+1}: {e}")
            try:
                driver.back()
                time.sleep(1)
            except:
                pass
            continue
    
    if process_callback:
        print(f"\nEvent scraping complete! Processed {processed_count} events.")
        return processed_count
    else:
        return scraped_events