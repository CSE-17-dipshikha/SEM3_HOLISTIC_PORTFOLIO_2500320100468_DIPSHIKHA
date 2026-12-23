import pandas as pd
import random
from datetime import datetime, timedelta, timezone

random.seed(42)

# Total number of users
users = 200

# Website pages
pages = [
    "/home",
    "/products",
    "/product-details",
    "/cart",
    "/checkout"
]

# Traffic sources
traffic_sources = [
    "Google",
    "Instagram",
    "Facebook",
    "Direct",
    "Email"
]

# Devices
devices = ["Mobile", "Desktop", "Tablet"]

# Countries
countries = ["India", "USA", "UK", "Canada", "Australia"]

# Website events
events = [
    "page_view",
    "product_view",
    "add_to_cart",
    "purchase"
]

data = []
event_id = 1

# Generate website traffic data
for user in range(1, users + 1):

    user_id = f"U{user:03d}"

    # Each user can have 1 to 3 sessions
    number_of_sessions = random.randint(1, 3)

    for session in range(number_of_sessions):

        # Generate session starting time
        start_time = datetime.now(timezone.utc) - timedelta(
            days=random.randint(1, 30),
            hours=random.randint(0, 23)
        )

        # Identify bot traffic
        is_bot = random.random() < 0.08

        traffic_source = random.choice(traffic_sources)
        device = random.choice(devices)
        country = random.choice(countries)

        if is_bot:
            user_agent = "Googlebot"
        else:
            user_agent = "Chrome"

        # Generate events in each session
        number_of_events = random.randint(1, 6)

        for i in range(number_of_events):

            event_name = random.choice(events)
            page_url = random.choice(pages)

            event_time = start_time + timedelta(
                minutes=i * random.randint(1, 5)
            )

            data.append({
                "event_id": event_id,
                "user_id": user_id,
                "event_timestamp": event_time.isoformat(),
                "event_name": event_name,
                "page_url": page_url,
                "traffic_source": traffic_source,
                "device": device,
                "country": country,
                "user_agent": user_agent,
                "is_bot": is_bot
            })

            event_id += 1

# Convert data into DataFrame
df = pd.DataFrame(data)

# Add 5 duplicate records for data quality testing
duplicates = df.sample(5, random_state=42)

df = pd.concat([df, duplicates], ignore_index=True)

# Save dataset in CSV format
df.to_csv("dataset/website_traffic.csv", index=False)

# Display dataset information
print("===================================")
print("DATASET GENERATED SUCCESSFULLY!")
print("===================================")

print("Total Records:", len(df))
print("Unique Users:", df["user_id"].nunique())
print("Bot Records:", df["is_bot"].sum())

print("\nFirst 5 Records:")
print(df.head())

print("\nDataset saved at: dataset/website_traffic.csv")