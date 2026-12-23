import pandas as pd

# Load dataset
df = pd.read_csv("dataset/website_traffic.csv")

# 1. Dataset shape
print("\n1. DATASET SHAPE")
print(df.shape)

# 2. First five records
print("\n2. FIRST FIVE RECORDS")
print(df.head())

# 3. Column names
print("\n3. COLUMN NAMES")
print(df.columns.tolist())

# 4. Data types
print("\n4. DATA TYPES")
print(df.dtypes)

# 5. Missing values
print("\n5. MISSING VALUES")
print(df.isnull().sum())

# 6. Duplicate records
print("\n6. DUPLICATE RECORDS")
print(df.duplicated().sum())

# 7. Unique users
print("\n7. UNIQUE USERS")
print(df["user_id"].nunique())

# 8. Traffic sources
print("\n8. TRAFFIC SOURCES")
print(df["traffic_source"].value_counts())

# 9. Bot traffic
print("\n9. BOT TRAFFIC")
print(df["is_bot"].value_counts())

print("\nDATASET INSPECTION COMPLETED!")
