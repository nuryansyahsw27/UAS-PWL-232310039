import sys
import json
import joblib
import pandas as pd

# ==========================
# LOAD MODEL
# ==========================

model = joblib.load(
    "random_forest_model.pkl"
)

# ==========================
# VALIDATE INPUT
# ==========================

if len(sys.argv) != 6:
    print(
        "Usage: python predict.py "
        "<cpu> <memory> <disk> <network> <load>"
    )
    sys.exit(1)

cpu = float(sys.argv[1])
memory = float(sys.argv[2])
disk = float(sys.argv[3])
network = float(sys.argv[4])
load = float(sys.argv[5])

# ==========================
# PREPARE DATA
# ==========================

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

# ==========================
# OUTPUT JSON
# ==========================

result = {
    "cpu_usage": cpu,
    "memory_usage": memory,
    "disk_usage": disk,
    "network_usage": network,
    "load_usage": load,
    "prediction": prediction
}

print(
    json.dumps(
        result,
        indent=4
    )
)