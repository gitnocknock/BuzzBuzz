from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from datetime import datetime
import time
import requests

def scrape_club(driver):
    driver.get("https://gatech.campuslabs.com/engage/organizations")
    time.sleep(2)

    club_links = driver.find_elements(By.CSS_SELECTOR, "#org-search-results a")
    scraped_clubs = []  
    
    for i in range(len(club_links)):
        try:
            club_links = driver.find_elements(By.CSS_SELECTOR, "#org-search-results a")
            link = club_links[i]
        
            club_url = link.get_attribute("href")
            
            print(f"=== Club {i+1}/{len(club_links)} ===")
            print(f"    URL: {club_url}")
            
            driver.get(club_url)
            time.sleep(2)  
            
            page_text = driver.find_element(By.TAG_NAME, "body").text

            try:
                response = requests.get("http://127.0.0.1:8000/api/clubs/")
                club_response = response.json()
                exisiting_club = {club['club_name'] for club in club_response}
            except:
                exisiting_club = set()
                print("Didn't work.\n")

        
            if "Additional Information" in page_text:
                try:
                    club_name = driver.find_element(By.TAG_NAME, "h1").text
                    print(f"Club name: {club_name}")

                    try:
                        about = driver.find_element(By.XPATH, "//div[contains(@class, 'bodyText-large')]").text
                        print(f"About: {about[:100]}...")
                    except:
                        about = None
                        print("No about section")

                    try:
                        email_div = driver.find_element(By.XPATH, "//span[text()='Contact Email']/parent::div")
                        email_text = email_div.text
                        contact_email = email_text.split('\n')[-1].strip()
                        print(f"Contact Email: {contact_email}")
                    except:
                        contact_email = None
                        print("No contact email")

                    try:
                        dues_section = driver.find_element(By.XPATH, "//div[contains(text(), 'Does your organization collect dues?')]/following-sibling::div")
                        dues = dues_section.text.strip()
                        print(f"Dues: {dues}")
                    except:
                        dues = None
                        print("No dues section")
                
                    try:
                        time_sec = driver.find_element(By.XPATH, "//div[contains(text(), 'What is the average time commitment for a member of your organization?')]/following-sibling::div")
                        time_comm = time_sec.text.strip()
                        print(f"Time commitment: {time_comm}")
                    except:
                        time_comm = None
                        print("No time commitment")
                    
                    try:
                        meeting_sec = driver.find_element(By.XPATH, "//div[contains(text(), 'Will your organization host meetings/events in-person, virtually, or hybrid format?')]/following-sibling::div")
                        meeting_time = meeting_sec.text.strip()
                        print(f"Meeting in person/virtual/hybrid: {meeting_time}")
                    except:
                        meeting_time = None
                        print("No meeting time")
            
                    if any(year in club_name for year in ["2018", "2019", "2020", "2021", "2022", "2023", "2024"]):
                        print(f"Skipping outdated club: {club_name}\n")
                        driver.back()
                        time.sleep(2)
                        continue

                    if club_name in exisiting_club:
                        print(f"Skipping club: {club_name}\n")
                        driver.back()
                        time.sleep(2)
                        continue
            
                    club_data = {
                        "club_name": club_name,
                        "about": about,
                        "dues": dues,
                        "time_commitment": time_comm,
                        "contact_email": contact_email,
                        "meeting_time": meeting_time,
                        "url": club_url,
                    }
                    scraped_clubs.append(club_data)
                    print(f"Saved club data\n")
                        
                except Exception as e:
                    print(f"Error parsing club data: {e}")
            else:
                print("No 'Additional Information' section found")
        
            driver.back()
            time.sleep(2)
        
        except Exception as e:
            print(f"Error 404 {i+1}: {e}")
            try:
                driver.back()
                time.sleep(1)
            except:
                pass
            continue
    
    print(f"\nScraping complete! Found {len(scraped_clubs)} clubs")
    return scraped_clubs