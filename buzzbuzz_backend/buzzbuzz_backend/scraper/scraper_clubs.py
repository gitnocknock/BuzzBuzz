from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
import time
import requests

def scrape_club(driver, process_callback=None):

    driver.get("https://gatech.campuslabs.com/engage/organizations")
    wait = WebDriverWait(driver, 10)
    time.sleep(2)

    # Expand club list
    print("Expanding club list...")
    for i in range(70): 
        driver.execute_script("window.scrollTo(0, document.body.scrollHeight)")
        try:
            load_button = wait.until(EC.element_to_be_clickable((By.XPATH, "//button[contains(., 'Load More')]")))
            load_button.click()
            time.sleep(2) 
        except Exception:
            print(f"Reached end of list or button not found at scroll {i+1}")
            break

    club_elements = driver.find_elements(By.CSS_SELECTOR, "#org-search-results a")
    club_urls = [el.get_attribute("href") for el in club_elements if el.get_attribute("href")]
    print(f"Captured {len(club_urls)} URLs. Starting deep crawl...")

    try:
        response = requests.get("http://127.0.0.1:8000/api/clubs/", timeout=5)
        existing_clubs = {club['club_name'] for club in response.json()}
    except Exception as e:
        existing_clubs = set()
        print(f"Could not fetch existing clubs: {e}")

    scraped_clubs = [] 
    processed_count = 0

    for i, url in enumerate(club_urls):
        try:
            print(f"=== Club {i+1}/{len(club_urls)} ===")
            driver.get(url)
            
            club_name = wait.until(EC.presence_of_element_located((By.TAG_NAME, "h1"))).text
            
            if club_name in existing_clubs:
                print(f"Skipping (Already Scraped): {club_name}")
                continue
            
            outdated_years = [str(year) for year in range(2018, 2025)]
            if any(year in club_name for year in outdated_years):
                print(f"Skipping (Outdated): {club_name}")
                continue

            page_source = driver.page_source
            if "Additional Information" not in page_source:
                print("No 'Additional Information' section found. Skipping.")
                continue

            try:
                about = driver.find_element(By.XPATH, "//div[contains(@class, 'bodyText-large')]").text
            except:
                about = None

            try:
                email_div = driver.find_element(By.XPATH, "//span[text()='Contact Email']/parent::div")
                contact_email = email_div.text.split('\n')[-1].strip()
            except:
                contact_email = None

            try:
                dues = driver.find_element(By.XPATH, "//div[contains(text(), 'Does your organization collect dues?')]/following-sibling::div").text.strip()
            except:
                dues = None
            
            try:
                time_comm = driver.find_element(By.XPATH, "//div[contains(text(), 'average time commitment')]/following-sibling::div").text.strip()
            except:
                time_comm = None
            
            try:
                meeting_format = driver.find_element(By.XPATH, "//div[contains(text(), 'host meetings/events')]/following-sibling::div").text.strip()
            except:
                meeting_format = None
            
            if (time_comm is None) and (dues is None) and (meeting_format is None):
                print("Skip this club since it has no information.\n")
                continue

            club_data = {
                "club_name": club_name,
                "about": about,
                "dues": dues,
                "time_commitment": time_comm,
                "contact_email": contact_email,
                "meeting_time": meeting_format,
                "url": url,
            }
            
            if process_callback:
                try:
                    process_callback(club_data)
                    processed_count += 1
                    print(f"Successfully processed: {club_name}")
                except Exception as e:
                    print(f"Error processing {club_name}: {e}")
            else:
                scraped_clubs.append(club_data)
                print(f"Successfully scraped: {club_name}")

        except Exception as e:
            print(f"Error on club {i+1} ({url}): {e}")
            continue

    if process_callback:
        print(f"\nScraping complete! Processed {processed_count} clubs.")
        return processed_count
    else:
        print(f"\nScraping complete! Found {len(scraped_clubs)} new clubs.")
        return scraped_clubs