import pandas as pd

# Load sessionised dataset
df = pd.read_csv("dataset/sessionised_website_traffic.csv")

# Convert timestamp
df["event_timestamp"] = pd.to_datetime(
    df["event_timestamp"], utc=True
)

# Create session-level summary
sessions = df.groupby("session_id").agg(
    user_id=("user_id", "first"),
    session_start=("event_timestamp", "min"),
    session_end=("event_timestamp", "max"),
    total_events=("event_id", "count"),
    total_pages=("page_url", "nunique"),
    traffic_source=("traffic_source", "first"),
    device=("device", "first")
).reset_index()

# Calculate session duration in minutes
sessions["duration_minutes"] = (
    sessions["session_end"] - sessions["session_start"]
).dt.total_seconds() / 60

# Identify bounced sessions (one unique page)
sessions["is_bounce"] = sessions["total_pages"] == 1

# Identify converted sessions (at least one purchase)
purchase_sessions = df[df["event_name"] == "purchase"][
    "session_id"
].unique()

sessions["is_converted"] = (
    sessions["session_id"].isin(purchase_sessions)
)

# Calculate KPIs
total_sessions = len(sessions)
total_users = df["user_id"].nunique()

average_duration = sessions["duration_minutes"].mean()

bounce_rate = (
    sessions["is_bounce"].sum() / total_sessions
) * 100

conversion_rate = (
    sessions["is_converted"].sum() / total_sessions
) * 100

# Print KPI report
print("\n========== WEBSITE KPI REPORT ==========")

print("Total Users:", total_users)
print("Total Sessions:", total_sessions)

print("Average Session Duration:",
      round(average_duration, 2), "minutes")

print("Bounce Rate:", round(bounce_rate, 2), "%")

print("Converted Sessions:", sessions["is_converted"].sum())

print("Conversion Rate:", round(conversion_rate, 2), "%")

# Top 10 visited pages
print("\n========== TOP 10 VISITED PAGES ==========")

top_pages = df["page_url"].value_counts().head(10)
print(top_pages)

# Traffic source analysis
print("\n========== TRAFFIC SOURCE ANALYSIS ==========")

source_analysis = sessions.groupby("traffic_source").agg(
    total_sessions=("session_id", "count"),
    converted_sessions=("is_converted", "sum")
).reset_index()

print(source_analysis)

# Save reports
sessions.to_csv("dataset/session_kpi_report.csv", index=False)

top_pages.to_csv("reports/top_pages.csv")

source_analysis.to_csv(
    "reports/traffic_source_analysis.csv", index=False
)

print("\nKPI Analysis Completed Successfully!")
print("Reports saved in dataset and reports folders.")