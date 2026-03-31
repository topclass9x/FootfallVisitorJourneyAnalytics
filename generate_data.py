import json, random, uuid
from datetime import datetime, timedelta, date

MUSEUM_ZONES = [
    {"zone_id": "Z01", "zone_name": "Main Entrance", "floor": 1, "zone_type": "entrance", "capacity": 200},
    {"zone_id": "Z02", "zone_name": "Ticketing Hall", "floor": 1, "zone_type": "service", "capacity": 80},
    {"zone_id": "Z03", "zone_name": "Ancient Civilizations Gallery", "floor": 1, "zone_type": "exhibition", "capacity": 120},
    {"zone_id": "Z04", "zone_name": "Modern Art Wing", "floor": 1, "zone_type": "exhibition", "capacity": 100},
    {"zone_id": "Z05", "zone_name": "Gift Shop", "floor": 1, "zone_type": "retail", "capacity": 40},
    {"zone_id": "Z06", "zone_name": "Cafe", "floor": 1, "zone_type": "food", "capacity": 60},
    {"zone_id": "Z07", "zone_name": "Interactive Science Hall", "floor": 2, "zone_type": "exhibition", "capacity": 150},
    {"zone_id": "Z08", "zone_name": "Photography Exhibition", "floor": 2, "zone_type": "exhibition", "capacity": 80},
    {"zone_id": "Z09", "zone_name": "Sculpture Garden", "floor": 2, "zone_type": "exhibition", "capacity": 100},
    {"zone_id": "Z10", "zone_name": "Temporary Exhibition A", "floor": 2, "zone_type": "exhibition", "capacity": 90},
    {"zone_id": "Z11", "zone_name": "Childrens Discovery Zone", "floor": 3, "zone_type": "exhibition", "capacity": 70},
    {"zone_id": "Z12", "zone_name": "Rooftop Terrace", "floor": 3, "zone_type": "leisure", "capacity": 50},
    {"zone_id": "Z13", "zone_name": "Lecture Theater", "floor": 3, "zone_type": "event", "capacity": 200},
    {"zone_id": "Z14", "zone_name": "Corridor F1-F2", "floor": 1, "zone_type": "corridor", "capacity": 50},
    {"zone_id": "Z15", "zone_name": "Corridor F2-F3", "floor": 2, "zone_type": "corridor", "capacity": 50}
]

def hourly_traffic_multiplier(hour):
    pattern = {9: 0.3, 10: 0.6, 11: 0.9, 12: 1.0, 13: 0.95, 14: 0.85, 15: 0.7, 16: 0.5, 17: 0.3, 18: 0.1}
    return pattern.get(hour, 0.05)

def zone_popularity(zone):
    weights = {"entrance": 1.0, "exhibition": 0.7, "food": 0.5, "retail": 0.4, "service": 0.6, "corridor": 0.8, "leisure": 0.3, "event": 0.2}
    return weights.get(zone["zone_type"], 0.5)

random.seed(42)
all_events = []
start = date(2026, 3, 1)
end = date(2026, 3, 31)
d = start
while d <= end:
    dt = datetime(d.year, d.month, d.day)
    is_weekend = dt.weekday() >= 5
    weekend_boost = 1.4 if is_weekend else 1.0
    for hour in range(9, 19):
        traffic = hourly_traffic_multiplier(hour) * weekend_boost
        for zone in MUSEUM_ZONES:
            base_visitors = int(zone["capacity"] * traffic * zone_popularity(zone))
            visitor_count = max(1, base_visitors + random.randint(-10, 10))
            for minute_offset in [0, 15, 30, 45]:
                ts = dt.replace(hour=hour, minute=minute_offset, second=random.randint(0, 59))
                quarter_count = max(0, visitor_count // 4 + random.randint(-3, 3))
                dwell_map = {
                    "exhibition": random.randint(300, 1200),
                    "food": random.randint(600, 1800),
                    "retail": random.randint(180, 600),
                    "entrance": random.randint(30, 120),
                    "corridor": random.randint(15, 60),
                    "service": random.randint(60, 300),
                    "leisure": random.randint(300, 900),
                    "event": random.randint(1800, 3600)
                }
                avg_dwell = dwell_map.get(zone["zone_type"], 300)
                adults = int(quarter_count * random.uniform(0.5, 0.7))
                children = int(quarter_count * random.uniform(0.1, 0.3))
                seniors = int(quarter_count * random.uniform(0.05, 0.2))
                all_events.append({
                    "event_id": str(uuid.uuid4()),
                    "timestamp": ts.isoformat(),
                    "zone_id": zone["zone_id"],
                    "zone_name": zone["zone_name"],
                    "floor": zone["floor"],
                    "zone_type": zone["zone_type"],
                    "visitor_count": quarter_count,
                    "avg_dwell_seconds": avg_dwell,
                    "entries": max(0, quarter_count + random.randint(-2, 5)),
                    "exits": max(0, quarter_count + random.randint(-5, 2)),
                    "occupancy_pct": round(min(100, (quarter_count / zone["capacity"]) * 100), 1),
                    "demographics": {"adults": adults, "children": children, "seniors": seniors},
                    "camera_id": f"CAM-{zone['zone_id']}-{random.choice(['A','B'])}",
                    "confidence_score": round(random.uniform(0.85, 0.99), 3)
                })
    d += timedelta(days=1)

with open("/Users/jzaw/.snowflake/cortex/playground/workspace/museum-va-demo/all_events.json", "w") as f:
    for e in all_events:
        f.write(json.dumps(e) + "\n")

print(f"Generated {len(all_events)} events")
import os
sz = os.path.getsize("/Users/jzaw/.snowflake/cortex/playground/workspace/museum-va-demo/all_events.json")
print(f"File size: {sz / 1024 / 1024:.1f} MB")
