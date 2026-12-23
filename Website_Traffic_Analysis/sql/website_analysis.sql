-- 1. Total Website Events
SELECT COUNT(*) AS total_events
FROM website_traffic;

-- 2. Total Unique Users
SELECT COUNT(DISTINCT user_id) AS total_users
FROM website_traffic;

-- 3. Traffic Source Analysis
SELECT traffic_source, COUNT(*) AS total_events
FROM website_traffic
GROUP BY traffic_source
ORDER BY total_events DESC;

-- 4. Most Visited Pages
SELECT page_url, COUNT(*) AS total_visits
FROM website_traffic
GROUP BY page_url
ORDER BY total_visits DESC;

-- 5. Device Analysis
SELECT device, COUNT(*) AS total_events
FROM website_traffic
GROUP BY device;

-- 6. Event Analysis
SELECT event_name, COUNT(*) AS total_events
FROM website_traffic
GROUP BY event_name
ORDER BY total_events DESC;

-- 7. Purchase Analysis
SELECT COUNT(DISTINCT session_id) AS converted_sessions
FROM website_traffic
WHERE event_name = 'purchase';