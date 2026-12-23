import pandas as pd

# Load cleaned dataset
df = pd.read_csv("dataset/cleaned_website_traffic.csv")

# Convert timestamp into datetime
df["event_timestamp"] = pd.to_datetime(
    df["event_timestamp"],
    utc=True
)

# Sort data user-wise and time-wise
df = df.sort_values(
    ["user_id", "event_timestamp"]
)

# Calculate time difference between events
df["time_difference"] = (
    df.groupby("user_id")["event_timestamp"]
    .diff()
)

# Start a new session if gap is greater than 30 minutes
df["new_session"] = (
    (df["time_difference"].isna()) |
    (df["time_difference"] > pd.Timedelta(minutes=30))
)

# Assign session numbers to each user
df["session_number"] = (
    df.groupby("user_id")["new_session"]
    .cumsum()
)

# Create unique session IDs
df["session_id"] = (
    df["user_id"].astype(str)
    + "_S"
    + df["session_number"].astype(str)
)

# Save sessionised dataset
df.to_csv(
    "dataset/sessionised_website_traffic.csv",
    index=False
)

# Calculate session summary
sessions = df.groupby("session_id").agg(
    user_id=("user_id", "first"),
    session_start=("event_timestamp", "min"),
    session_end=("event_timestamp", "max"),
    total_events=("event_id", "count"),
    total_pages=("page_url", "nunique")
).reset_index()

# Calculate total sessions
print("\n========== SESSION ANALYSIS ==========")

print("Total Users:", df["user_id"].nunique())

print("Total Sessions:", df["session_id"].nunique())

print("Total Events:", len(df))

print("\nFirst 10 Sessions:")
print(sessions.head(10))

# Save session summary
sessions.to_csv(
    "dataset/session_summary.csv",
    index=False
)

print("\nSessionised dataset saved successfully!")
print("Session summary saved successfully!")
