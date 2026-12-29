import pandas as pd
import matplotlib.pyplot as plt

# Load dataset
df = pd.read_csv("dataset/sessionised_website_traffic.csv")

# Load session summary
sessions = pd.read_csv("dataset/session_summary.csv")

# 1. Traffic Source Chart
source_data = sessions["session_id"].value_counts() if False else (
    df.groupby("session_id")["traffic_source"].first().value_counts()
)

plt.figure(figsize=(8, 5))
source_data.plot(kind="bar")
plt.bar_label(plt.gca().containers[0], padding=3, fontsize=8)
plt.title("Website Traffic by Source")
plt.xlabel("Traffic Source")
plt.ylabel("Total Sessions")
plt.grid(axis="y", linestyle="--", alpha=0.3)
plt.tight_layout()
plt.savefig("reports/traffic_source_chart.png", dpi=300, bbox_inches="tight")
plt.close()

# 2. Top Pages Chart
page_data = df["page_url"].value_counts()

plt.figure(figsize=(8, 5))
page_data.plot(kind="bar")
plt.bar_label(plt.gca().containers[0], padding=3, fontsize=8)
plt.title("Most Visited Website Pages")
plt.xlabel("Website Pages")
plt.ylabel("Total Visits")
plt.grid(axis="y", linestyle="--", alpha=0.3)
plt.tight_layout()
plt.savefig("reports/top_pages_chart.png", dpi=300, bbox_inches="tight")
plt.close()

# 3. Device Analysis Chart
device_data = (
    df.groupby("session_id")["device"].first().value_counts()
)

plt.figure(figsize=(7, 5))
device_data.plot(kind="pie", autopct="%1.1f%%")
plt.title("Traffic by Device")
plt.ylabel("")
plt.grid(axis="y", linestyle="--", alpha=0.3)
plt.tight_layout()
plt.savefig("reports/device_analysis_chart.png", dpi=300, bbox_inches="tight")
plt.close()

# 4. Event Analysis Chart
event_data = df["event_name"].value_counts()

plt.figure(figsize=(8, 5))
event_data.plot(kind="bar")
plt.bar_label(plt.gca().containers[0], padding=3, fontsize=8)
plt.title("Website User Events")
plt.xlabel("Event Name")
plt.ylabel("Total Events")
plt.grid(axis="y", linestyle="--", alpha=0.3)
plt.tight_layout()
plt.savefig("reports/event_analysis_chart.png", dpi=300, bbox_inches="tight")
plt.close()

print("All 4 charts created successfully!")
