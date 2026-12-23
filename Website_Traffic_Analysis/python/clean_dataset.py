import pandas as pd

# Load original dataset
df = pd.read_csv("dataset/website_traffic.csv")

print("ORIGINAL DATA")
print("Total Records:", len(df))

# Step 1: Remove duplicate records
df = df.drop_duplicates()

print("\nAfter removing duplicates:")
print("Total Records:", len(df))

# Step 2: Remove bot traffic
df = df[df["is_bot"] == False]

print("\nAfter removing bot traffic:")
print("Total Records:", len(df))

# Step 3: Convert timestamp into datetime
df["event_timestamp"] = pd.to_datetime(
    df["event_timestamp"],
    utc=True,
    errors="coerce"
)

# Step 4: Remove rows with missing values
df = df.dropna()

# Step 5: Sort data by timestamp
df = df.sort_values("event_timestamp")

# Step 6: Reset index
df = df.reset_index(drop=True)

# Save cleaned dataset
df.to_csv("dataset/cleaned_website_traffic.csv", index=False)

# Final report
print("\n========== DATA CLEANING REPORT ==========")

print("Final Records:", len(df))
print("Missing Values:", df.isnull().sum().sum())
print("Duplicate Records:", df.duplicated().sum())

print("\nData Types:")
print(df.dtypes)

print("\nCleaned dataset saved successfully!")