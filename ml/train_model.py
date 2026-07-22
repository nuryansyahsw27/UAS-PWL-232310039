import os
import json
import joblib
import pandas as pd
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    classification_report,
    confusion_matrix,
    ConfusionMatrixDisplay
)

# ==========================
# SETUP
# ==========================

os.makedirs(
    "artifacts",
    exist_ok=True
)

# ==========================
# LOAD DATASET
# ==========================

df = pd.read_csv("metrics.csv")

print("\nDataset Shape:")
print(df.shape)

# ==========================
# FEATURES & TARGET
# ==========================

X = df[
    [
        "cpu_usage",
        "memory_usage",
        "disk_usage",
        "network_usage",
        "load_usage"
    ]
]

y = df["incident_label"]

# ==========================
# TRAIN TEST SPLIT
# ==========================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)

print("\nTraining Data:", len(X_train))
print("Testing Data :", len(X_test))

# ==========================
# RANDOM FOREST MODEL
# ==========================

model = RandomForestClassifier(
    n_estimators=100,
    random_state=42
)

model.fit(
    X_train,
    y_train
)

# ==========================
# PREDICTION
# ==========================

y_pred = model.predict(X_test)

# ==========================
# EVALUATION
# ==========================

accuracy = accuracy_score(
    y_test,
    y_pred
)

print("\nAccuracy:")
print(accuracy)

report = classification_report(
    y_test,
    y_pred
)

print("\nClassification Report:")
print(report)

cm = confusion_matrix(
    y_test,
    y_pred
)

print("\nConfusion Matrix:")
print(cm)

# ==========================
# FEATURE IMPORTANCE
# ==========================

importance = pd.DataFrame({
    "feature": X.columns,
    "importance": model.feature_importances_
})

importance = importance.sort_values(
    by="importance",
    ascending=False
)

print("\nFeature Importance:")
print(importance)

# ==========================
# SAVE MODEL
# ==========================

joblib.dump(
    model,
    "random_forest_model.pkl"
)

print("\nModel saved: random_forest_model.pkl")

# ==========================
# SAVE CLASSIFICATION REPORT
# ==========================

with open(
    "artifacts/classification_report.txt",
    "w"
) as f:
    f.write(report)

print(
    "Saved: artifacts/classification_report.txt"
)

# ==========================
# SAVE CONFUSION MATRIX
# ==========================

disp = ConfusionMatrixDisplay(
    confusion_matrix=cm,
    display_labels=model.classes_
)

disp.plot()

plt.tight_layout()

plt.savefig(
    "artifacts/confusion_matrix.png"
)

plt.close()

print(
    "Saved: artifacts/confusion_matrix.png"
)

# ==========================
# SAVE FEATURE IMPORTANCE
# ==========================

plt.figure(figsize=(8, 5))

plt.barh(
    importance["feature"],
    importance["importance"]
)

plt.xlabel("Importance")
plt.ylabel("Feature")
plt.title("Random Forest Feature Importance")

plt.tight_layout()

plt.savefig(
    "artifacts/feature_importance.png"
)

plt.close()

print(
    "Saved: artifacts/feature_importance.png"
)

# ==========================
# SAVE METRICS JSON
# ==========================

metrics = {
    "model": "RandomForestClassifier",
    "accuracy": float(accuracy),
    "train_samples": int(len(X_train)),
    "test_samples": int(len(X_test)),
    "features": list(X.columns),
    "class_distribution": {
        k: int(v)
        for k, v in df["incident_label"]
        .value_counts()
        .to_dict()
        .items()
    }
}

with open(
    "artifacts/metrics.json",
    "w"
) as f:
    json.dump(
        metrics,
        f,
        indent=4
    )

print(
    "Saved: artifacts/metrics.json"
)

print("\nTraining completed successfully!")