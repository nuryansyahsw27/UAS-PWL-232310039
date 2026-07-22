import json
import os
import smtplib

import joblib
import pandas as pd
import psycopg2

from dotenv import load_dotenv
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# ==========================
# LOAD MODEL
# ==========================

model = joblib.load(
    "random_forest_model.pkl"
)

load_dotenv()

EMAIL_USER = os.getenv(
    "EMAIL_USER"
)

EMAIL_PASSWORD = os.getenv(
    "EMAIL_PASSWORD"
)

ALERT_EMAIL = os.getenv(
    "ALERT_EMAIL"
)

# ==========================
# DATABASE CONNECTION
# ==========================

conn = psycopg2.connect(
    host="localhost",
    port=5433,
    database="smart_incident",
    user="admin",
    password="password123"
)

cursor = conn.cursor()

# ==========================
# GET LATEST UNPREDICTED METRIC
# ==========================

cursor.execute("""
SELECT
    m.id,
    m.cpu_usage,
    m.memory_usage,
    m.disk_usage,
    m.network_usage,
    m.load_usage,
    m.collected_at
FROM metrics m
LEFT JOIN predictions p
    ON m.id = p.metric_id
WHERE p.metric_id IS NULL
  AND m.load_usage IS NOT NULL
ORDER BY m.id DESC
LIMIT 1
""")

row = cursor.fetchone()

if row is None:

    print(
        json.dumps(
            {
                "message":
                "No new metrics available"
            }
        )
    )

    cursor.close()
    conn.close()
    exit()

# ==========================
# PREPARE DATA
# ==========================

metric_id = row[0]

cpu = float(row[1])
memory = float(row[2])
disk = float(row[3])
network = float(row[4])
load = float(row[5])

collected_at = str(row[6])

input_data = pd.DataFrame(
    [[
        cpu,
        memory,
        disk,
        network,
        load
    ]],
    columns=[
        "cpu_usage",
        "memory_usage",
        "disk_usage",
        "network_usage",
        "load_usage"
    ]
)

# ==========================
# PREDICT
# ==========================

prediction = model.predict(
    input_data
)[0]

confidence = float(
    model.predict_proba(
        input_data
    ).max() * 100
)

# ==========================
# SAVE PREDICTION
# ==========================

cursor.execute(
    """
    INSERT INTO predictions
    (
        metric_id,
        prediction,
        confidence
    )
    VALUES
    (
        %s,
        %s,
        %s
    )
    RETURNING id
    """,
    (
        metric_id,
        prediction,
        confidence
    )
)

prediction_id = cursor.fetchone()[0]

# ==========================
# MITIGATION GENERATION
# ==========================

mitigation = "Continue monitoring system performance."

if cpu >= 85:

    mitigation = (
        "CPU usage is critically high. "
        "Check top CPU-consuming processes, "
        "review workloads, and consider scaling."
    )

elif memory >= 85:

    mitigation = (
        "Memory utilization is critically high. "
        "Investigate memory leaks and increase memory allocation."
    )

elif disk >= 85:

    mitigation = (
        "Disk utilization is approaching capacity. "
        "Clean old files, rotate logs, and extend storage."
    )

elif load >= 8:

    mitigation = (
        "System load is high. "
        "Review running processes and distribute workloads."
    )

elif network >= 500:

    mitigation = (
        "Network traffic spike detected. "
        "Inspect traffic patterns and review firewall logs."
    )

# ==========================
# EMAIL ALERT
# ==========================

def send_email_alert(
    prediction,
    confidence,
    mitigation
):

    try:

        msg = MIMEMultipart()

        msg["From"] = EMAIL_USER
        msg["To"] = ALERT_EMAIL

        msg["Subject"] = (
            f"[{prediction}] Smart Incident Alert"
        )

        html = f"""
        <h2>Smart IT Incident Prediction</h2>

        <p>
            Prediction:
            <b>{prediction}</b>
        </p>

        <p>
            Confidence:
            <b>{confidence:.2f}%</b>
        </p>

        <p>
            Mitigation:
            {mitigation}
        </p>
        """

        msg.attach(
            MIMEText(
                html,
                "html"
            )
        )

        server = smtplib.SMTP(
            "smtp.gmail.com",
            587
        )

        server.starttls()

        server.login(
            EMAIL_USER,
            EMAIL_PASSWORD
        )

        server.send_message(msg)

        server.quit()

        print(
            "[EMAIL] Alert sent"
        )

    except Exception as e:

        print(
            "[EMAIL ERROR]",
            str(e)
        )

# ==========================
# CREATE NOTIFICATION
# ==========================

if prediction in ["WARNING", "CRITICAL"]:

    if prediction == "CRITICAL":

        title = "Critical Incident Risk"

        message = (
            f"Critical incident predicted "
            f"with {round(confidence,2)}% confidence."
        )

    else:

        title = "Warning Incident Risk"

        message = (
            f"Potential incident predicted "
            f"with {round(confidence,2)}% confidence."
        )

    cursor.execute(
        """
        INSERT INTO notifications
        (
            prediction_id,
            severity,
            title,
            message,
            mitigation
        )
        VALUES
        (
            %s,
            %s,
            %s,
            %s,
            %s
        )
        """,
        (
            prediction_id,
            prediction,
            title,
            message,
            mitigation
        )
    )

    send_email_alert(
    prediction,
    confidence,
    mitigation
)

# ==========================
# COMMIT
# ==========================

conn.commit()

# ==========================
# OUTPUT
# ==========================

result = {
    "prediction_id": prediction_id,
    "metric_id": metric_id,
    "collected_at": collected_at,
    "cpu_usage": cpu,
    "memory_usage": memory,
    "disk_usage": disk,
    "network_usage": network,
    "load_usage": load,
    "prediction": prediction,
    "confidence": round(confidence, 2),
    "mitigation": mitigation
}

print(
    json.dumps(
        result,
        indent=4
    )
)

# ==========================
# CLEANUP
# ==========================

cursor.close()
conn.close()