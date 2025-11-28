import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

client = OpenAI(api_key=OPENAI_API_KEY)

def run_ai_parser():
    response = client.responses.create(
        model="gpt-5-nano",
        input="Write a three-sentence story about a pretty nepali girl named Ayusma Chakre who loves animals and protects them."
    )

    print(response.output_text)

if __name__ == "__main__":
    run_ai_parser()
