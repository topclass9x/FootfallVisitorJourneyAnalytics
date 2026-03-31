import json
import random
import uuid
import os
import tempfile
from datetime import datetime, timedelta, date
import snowflake.connector

conn = snowflake.connector.connect(
    connection_name=os.getenv("SNOWFLAKE_CONNECTION_NAME") or "sfseapac-ijz_aws1"
)
cur = conn.cursor()
cur.execute("USE DATABASE MUSEUM_VA_DEMO")
cur.execute("USE SCHEMA PUBLIC")
cur.execute("USE WAREHOUSE MUSEUM_VA_WH")
print("Connected.")

MUSEUM_ZONES = [
    {"zone_id": "Z01", "zone_name": "Main Entrance", "floor": 1, "zone_type": "entrance", "capacity": 200},
    {"zone_id": "Z02", "zone_name": "Ticketing Hall", "floor": 1, "zone_type": "service", "capacity": 80},
    {"zone_id": "Z03", "zone_name": "Ancient Civilizations Gallery", "floor": 1, "zone_type": "exhibition", "capacity": 120},
    {"zone_id": "Z04", "zone_name": "Modern Art Wing", "floor": 1, "zone_type": "exhibition", "capacity": 100},
    {"zone_id": "Z05", "zone_name": "Gift Shop", "floor": 1, "zone_type": "retail", "capacity": 40},
    {"zone_id": "Z06", "zone_name": "Café", "floor": 1, "zone_type": "food", "capacity": 60},
    {"zone_id": "Z07", "zone_name": "Interactive Science Hall", "floor": 2, "zone_type": "exhibition", "capacity": 150},
    {"zone_id": "Z08", "zone_name": "Photography Exhibition", "floor": 2, "zone_type": "exhibition", "capacity": 80},
    {"zone_id": "Z09", "zone_name": "Sculpture Garden", "floor": 2, "zone_type": "exhibition", "capacity": 100},
    {"zone_id": "Z10", "zone_name": "Temporary Exhibition A", "floor": 2, "zone_type": "exhibition", "capacity": 90},
    {"zone_id": "Z11", "zone_name": "Children's Discovery Zone", "floor": 3, "zone_type": "exhibition", "capacity": 70},
    {"zone_id": "Z12", "zone_name": "Rooftop Terrace", "floor": 3, "zone_type": "leisure", "capacity": 50},
    {"zone_id": "Z13", "zone_name": "Lecture Theater", "floor": 3, "zone_type": "event", "capacity": 200},
    {"zone_id": "Z14", "zone_name": "Corridor F1-F2", "floor": 1, "zone_type": "corridor", "capacity": 50},
    {"zone_id": "Z15", "zone_name": "Corridor F2-F3", "floor": 2, "zone_type": "corridor", "capacity": 50}
]

cur.execute("""CREATE OR REPLACE TABLE MUSEUM_VA_DEMO.PUBLIC.ZONE_CONFIG (
    ZONE_ID STRING, ZONE_NAME STRING, FLOOR INT, ZONE_TYPE STRING, CAPACITY INT
)""")
for z in MUSEUM_ZONES:
    cur.execute("INSERT INTO ZONE_CONFIG VALUES (%s, %s, %s, %s, %s)",
        (z["zone_id"], z["zone_name"], z["floor"], z["zone_type"], z["capacity"]))
print(f"Loaded {len(MUSEUM_ZONES)} zones into ZONE_CONFIG")

def hourly_traffic_multiplier(hour):
    pattern = {9: 0.3, 10: 0.6, 11: 0.9, 12: 1.0, 13: 0.95, 14: 0.85, 15: 0.7, 16: 0.5, 17: 0.3, 18: 0.1}
    return pattern.get(hour, 0.05)

def zone_popularity(zone):
    weights = {"entrance": 1.0, "exhibition": 0.7, "food": 0.5, "retail": 0.4, "service": 0.6, "corridor": 0.8, "leisure": 0.3, "event": 0.2}
    return weights.get(zone["zone_type"], 0.5)

def generate_va_api_response(target_date, zones):
    events = []
    dt = datetime.strptime(target_date, "%Y-%m-%d")
    is_weekend = dt.weekday() >= 5
    weekend_boost = 1.4 if is_weekend else 1.0
    for hour in range(9, 19):
        traffic = hourly_traffic_multiplier(hour) * weekend_boost
        for zone in zones:
            base_visitors = int(zone["capacity"] * traffic * zone_popularity(zone))
            visitor_count = max(1, base_visitors + random.randint(-10, 10))
            for minute_offset in [0, 15, 30, 45]:
                ts = dt.replace(hour=hour, minute=minute_offset, second=random.randint(0, 59))
                quarter_count = max(0, visitor_count // 4 + random.randint(-3, 3))
                avg_dwell = {"exhibition": random.randint(300, 1200), "food": random.randint(600, 1800),
                    "retail": random.randint(180, 600), "entrance": random.randint(30, 120),
                    "corridor": random.randint(15, 60), "service": random.randint(60, 300),
                    "leisure": random.randint(300, 900), "event": random.randint(1800, 3600)
                }.get(zone["zone_type"], 300)
                events.append({
                    "event_id": str(uuid.uuid4()), "timestamp": ts.isoformat(),
                    "zone_id": zone["zone_id"], "zone_name": zone["zone_name"],
                    "floor": zone["floor"], "zone_type": zone["zone_type"],
                    "visitor_count": quarter_count, "avg_dwell_seconds": avg_dwell,
                    "entries": max(0, quarter_count + random.randint(-2, 5)),
                    "exits": max(0, quarter_count + random.randint(-5, 2)),
                    "occupancy_pct": round(min(100, (quarter_count / zone["capacity"]) * 100), 1),
                    "demographics": {
                        "adults": int(quarter_count * random.uniform(0.5, 0.7)),
                        "children": int(quarter_count * random.uniform(0.1, 0.3)),
                        "seniors": int(quarter_count * random.uniform(0.05, 0.2))
                    },
                    "camera_id": f"CAM-{zone['zone_id']}-{random.choice(['A','B'])}",
                    "confidence_score": round(random.uniform(0.85, 0.99), 3)
                })
    return events

def ingest_day(target_date):
    events = generate_va_api_response(target_date, MUSEUM_ZONES)
    with tempfile.NamedTemporaryFile(mode='w', suffix='.json', delete=False, prefix=f'va_{target_date}_') as f:
        json.dump(events, f)
        tmp_path = f.name
    filename = f"va_events_{target_date}.json"
    cur.execute(f"PUT 'file://{tmp_path}' @VA_DATA_STAGE/{filename} AUTO_COMPRESS=TRUE OVERWRITE=TRUE")
    os.unlink(tmp_path)
    cur.execute(f"""
        COPY INTO RAW_VISITOR_EVENTS (RAW_DATA, FILENAME, LOAD_TS)
        FROM (SELECT $1, '{filename}', CURRENT_TIMESTAMP() FROM @VA_DATA_STAGE/{filename})
        FILE_FORMAT = (FORMAT_NAME = 'JSON_FF') ON_ERROR = 'CONTINUE'
    """)
    return len(events)

print("Ingesting 31 days of data (March 2026)...")
start = date(2026, 3, 1)
end = date(2026, 3, 31)
total_events = 0
d = start
while d <= end:
    count = ingest_day(d.strftime("%Y-%m-%d"))
    total_events += count
    if d.day % 7 == 0 or d == end:
        print(f"  {d} — running total: {total_events:,}")
    d += timedelta(days=1)

cur.execute("SELECT COUNT(*) FROM RAW_VISITOR_EVENTS")
print(f"\nDone! RAW_VISITOR_EVENTS has {cur.fetchone()[0]:,} rows")

days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
cur.execute("""CREATE TABLE IF NOT EXISTS MUSEUM_VA_DEMO.PUBLIC.BESTTIME_BENCHMARKS (
    VENUE_NAME STRING, VENUE_ADDRESS STRING, DAY_OF_WEEK STRING,
    HOUR INT, BUSYNESS_PCT FLOAT, IS_PEAK BOOLEAN,
    FETCHED_AT TIMESTAMP_NTZ DEFAULT CURRENT_TIMESTAMP()
)""")
for day in days:
    is_weekend = day in ("Saturday", "Sunday")
    base_pattern = [5, 5, 5, 5, 5, 5, 10, 15, 25, 40, 60, 80, 95, 90, 75, 60, 45, 30, 20, 15, 10, 5, 5, 5]
    for hour in range(24):
        boost = 1.3 if is_weekend else 1.0
        pct = min(100, int(base_pattern[hour] * boost + random.randint(-5, 5)))
        cur.execute("INSERT INTO BESTTIME_BENCHMARKS (VENUE_NAME, VENUE_ADDRESS, DAY_OF_WEEK, HOUR, BUSYNESS_PCT, IS_PEAK) VALUES (%s, %s, %s, %s, %s, %s)",
            ("Museum Benchmark", "City Center", day, hour, pct, pct >= 75))
print("Loaded BestTime benchmark data.")

cur.close()
conn.close()
print("Data loading complete!")
