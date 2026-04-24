import joblib
import pandas as pd
import numpy as np

model  = joblib.load("../models/model.pkl")
scaler = joblib.load("../models/scaler.pkl")

cols = ["Open","Close","High","Low","Volume","RSI","MACD",
        "Bollinger_Upper","Bollinger_Lower","Sentiment_Score",
        "GDP_Growth","Inflation_Rate"]

tests = [
    [0.45, 0.47, 0.50, 0.43, 0.30, 0.65, 0.55, 0.52, 0.40, 0.75, 0.60, 0.20],
    [0.10, 0.08, 0.12, 0.07, 0.90, 0.25, 0.15, 0.13, 0.05, 0.20, 0.10, 0.80],
    [0.80, 0.85, 0.88, 0.78, 0.50, 0.70, 0.80, 0.87, 0.75, 0.90, 0.70, 0.10],
]

lines = []
for i, t in enumerate(tests):
    df = pd.DataFrame([t], columns=cols)
    scaled = scaler.transform(df)
    pred = model.predict(scaled)[0]
    prob = model.predict_proba(scaled)[0]
    label = "UP" if pred == 1 else "DOWN"
    conf = round(max(prob) * 100, 2)
    lines.append(f"Test {i+1}: {label} | Confidence: {conf}%")

with open("results.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

# 0.115891492	0.136392144	0.127544575	0.129003745	0.96524328	0.994747828	0.862117298	0.142474565	0.133766222	0.875458393	0.580929429	0.218785147	1
# [0.115891492,0.136392144,0.127544575,0.129003745,0.96524328,0.994747828,0.862117298,0.142474565,0.133766222,0.875458393,0.580929429,0.218785147]