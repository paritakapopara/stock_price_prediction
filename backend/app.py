"""
Flask backend for Stock Market Prediction.
Loads a trained ML model and StandardScaler (12 features),
exposes /predict endpoint.
Falls back to a dummy model if pkl files are missing.
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import os

app = Flask(__name__)
CORS(app)

# ─── The 12 raw features expected by the model ──────────────────────────────
RAW_FEATURE_NAMES = [
    "Open", "Close", "High", "Low", "Volume",
    "RSI", "MACD",
    "Bollinger_Upper", "Bollinger_Lower",
    "Sentiment_Score", "GDP_Growth", "Inflation_Rate",
]

# ─── Model Loading ──────────────────────────────────────────────────────────
MODEL_DIR = os.path.join(os.path.dirname(__file__), "..", "models")
model     = None
scaler    = None
DECISION_THRESHOLD = 0.3   
try:
    import joblib
    model_path     = os.path.join(MODEL_DIR, "model.pkl")
    scaler_path    = os.path.join(MODEL_DIR, "scaler.pkl") 

    if os.path.exists(model_path) and os.path.exists(scaler_path):
        model  = joblib.load(model_path)
        scaler = joblib.load(scaler_path)
        print("Loaded trained model and scaler from disk.")
    else:
        raise FileNotFoundError("model.pkl or scaler.pkl not found")
except Exception as e:
    print(f" Could not load model ({e}). Creating fallback dummy model.")
    from sklearn.linear_model import LogisticRegression
    from sklearn.preprocessing import StandardScaler

    np.random.seed(42)
    X_dummy = np.random.rand(200, len(RAW_FEATURE_NAMES))
    y_dummy = (X_dummy[:, 0] + X_dummy[:, 1] > 1).astype(int)
    scaler = StandardScaler().fit(X_dummy)
    model  = LogisticRegression().fit(scaler.transform(X_dummy), y_dummy)
    print(" Fallback dummy model ready.")

def parse_value(val):
    
    if isinstance(val, (int, float)):
        return float(val)
    val = str(val).strip()
    upper = val.upper()
    if upper.endswith('B'):
        return float(val[:-1]) * 1_000_000_000
    elif upper.endswith('M'):
        return float(val[:-1]) * 1_000_000
    elif upper.endswith('K'):
        return float(val[:-1]) * 1_000
    elif val.endswith('%'):
        return float(val[:-1])
    else:
        return float(val)


# ─── Routes ──────────────────────────────────────────────────────────────────
@app.route("/")
def home():
    """Health check endpoint."""
    return jsonify({"status": "ok", "message": "Stock Predictor API is running"})


@app.route("/predict", methods=["POST"])
def predict():
    """
    Accept JSON with 12 named feature fields or a 'features' array.
    Values can be raw user input: "2.3B", "-2.34", "40000", "-2.8%", etc.
    Scale the input, predict, and return result with confidence.
    """
    try:
        data = request.get_json(force=True)

        # --- Build feature array (parse raw user input) --------------------------
        if "features" in data and isinstance(data["features"], list):
            vals = data["features"]
            if len(vals) != len(RAW_FEATURE_NAMES):
                return jsonify({
                    "error": f"Expected {len(RAW_FEATURE_NAMES)} features "
                             f"({', '.join(RAW_FEATURE_NAMES)}), got {len(vals)}."
                }), 400
            features = [parse_value(v) for v in vals]   # ← handles B/M/K/%/negatives
        else:
            # Named fields
            missing = [f for f in RAW_FEATURE_NAMES if f not in data]
            if missing:
                return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400
            features = [parse_value(data[f]) for f in RAW_FEATURE_NAMES]  # ← handles B/M/K/%/negatives

        import pandas as pd
        df_input = pd.DataFrame([features], columns=RAW_FEATURE_NAMES)

        # --- Scale and predict ---------------------------------------------------
        arr_scaled = scaler.transform(df_input)

        prob       = model.predict_proba(arr_scaled)[0]   # [prob_down, prob_up]
        prob_up    = prob[1]
        prob_down  = prob[0]

        # Apply precision-tuned threshold
        prediction = 1 if prob_up >= DECISION_THRESHOLD else 0
        result     = "YES ✅ (UP 📈)" if prediction == 1 else "NO ❌ (DOWN 📉)"

        confidence    = round(prob_up * 100, 2) if prediction == 1 else round(prob_down * 100, 2)
        confidence_up = round(prob_up * 100, 2)

        description = (
            "This prediction is based on 12 market indicators including "
            "price data (Open, High, Low, Close), Volume, technical indicators "
            "(RSI, MACD, Bollinger Bands), and macroeconomic factors "
            "(Sentiment Score, GDP Growth, Inflation Rate). "
            f"Decision threshold: {DECISION_THRESHOLD:.3f}."
        )

        return jsonify({
            "prediction":     result,
            "confidence":     f"{confidence:.2f}%",
            "probability_up": f"{confidence_up:.2f}%",
            "probability_down": f"{round(prob_down * 100, 2):.2f}%",
            "threshold":      f"{DECISION_THRESHOLD:.3f}",
            "description":    description,
        })

    except ValueError as ve:
        return jsonify({"error": f"Invalid input value: {str(ve)}"}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)