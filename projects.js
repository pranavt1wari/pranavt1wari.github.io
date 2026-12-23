export const projects = [
  {
    "id": "netsage",
    "title": "NetSage",
    "category": "NETWORKS \u00d7 MACHINE LEARNING",
    "desc": "From a suspicious network flow to an evidence-backed investigation.",
    "tags": [
      "XGBoost",
      "FastAPI",
      "RAG",
      "Docker"
    ],
    "metric": "0.9846 ROC-AUC",
    "repo": "netsage",
    "problem": "Network alerts say something looks suspicious, but rarely explain which evidence an engineer should investigate next.",
    "built": "A flow classifier paired with a bounded, read-only investigation agent. It retrieves local networking notes and inspects simulated DHCP, VLAN, RADIUS, and Wi-Fi logs to produce an evidence-linked report.",
    "steps": [
      "42-feature network flow",
      "XGBoost risk score",
      "Read-only evidence tools",
      "Retrieved reference notes",
      "Investigation report"
    ],
    "example": "An anomalous flow is scored, then investigated alongside authentication and DHCP evidence. The report separates the model\u2019s classification from the possible operational cause.",
    "code": "# Illustrative flow; see repository for implementation\nflow = validate_flow(payload)\nrisk = classifier.predict_proba(flow)\nevidence = investigate_with_read_only_tools(flow)\nreport = build_evidence_report(risk, evidence)",
    "result": "The committed XGBoost test artifact reports ROC-AUC 0.9846 and average precision 0.9884 across 82,332 rows at a frozen threshold of 0.25. Recall is 0.9999, with 15,544 false positives\u2014a meaningful tradeoff, not a claim of perfect detection.",
    "limit": "Benchmark flow data and simulated operational logs. These results do not establish production network performance.",
    "source": "netsage/evaluations/ml/test_metrics.json"
  },
  {
    "id": "fraud",
    "title": "Fraud Detection",
    "category": "IMBALANCED LEARNING \u00d7 ANALYTICS",
    "desc": "Finding rare fraudulent transactions in a sea of legitimate activity.",
    "tags": [
      "Python",
      "Scikit-learn",
      "SMOTE",
      "Streamlit"
    ],
    "metric": "~284K transactions",
    "repo": "Fraud-Detection-System",
    "problem": "Fraud makes up roughly 0.17% of the dataset, so a model can appear accurate while missing the events that matter.",
    "built": "A transaction pipeline with preprocessing, imbalance handling, classification, probability-based risk levels, and an analytical dashboard. Evaluation focuses on ranking and minority-class detection.",
    "steps": [
      "Transaction features",
      "Scale transaction amount",
      "Trained classifier",
      "Fraud probability",
      "Risk-level dashboard"
    ],
    "example": "A transaction containing anonymized V1\u2013V28 features and Amount is transformed using the saved scaler. The model returns a fraud probability and LOW, MEDIUM, or HIGH risk label.",
    "code": "# Excerpt: src/predict.py\ndf = df[self.feature_names]\ndf['Amount'] = self.scaler.transform(df[['Amount']])\nprob = self.model.predict_proba(df)[0, 1]\npred = int(prob > 0.5)",
    "result": "Built an end-to-end workflow around a highly imbalanced transaction dataset. The repository exposes single-transaction and batch predictions, along with dashboard analysis.",
    "limit": "An educational dataset and simulated dashboard stream; not a deployed financial decision system.",
    "source": "src/predict.py"
  },
  {
    "id": "mates",
    "title": "MATES",
    "category": "FULL STACK \u00d7 RECOMMENDATIONS",
    "desc": "A social app that starts with shared taste, not endless swiping.",
    "tags": [
      "Flutter",
      "TypeScript",
      "Fastify",
      "PostgreSQL"
    ],
    "metric": "Multi-signal matching",
    "repo": "mates",
    "problem": "Generic profile matching misses the overlap in music, films, books, and personal style that can make a connection feel meaningful.",
    "built": "A Flutter client with a TypeScript API for taste profiles, discovery, connections, communities, and chat. Compatibility blends multiple signals and handles incomplete preference profiles.",
    "steps": [
      "Build a taste profile",
      "Compare shared interests",
      "Combine compatibility signals",
      "Discover people",
      "Connect and chat"
    ],
    "example": "Two people with overlapping music and film tastes receive a compatibility score. Missing preference categories are handled without treating every unanswered field as a disagreement.",
    "code": "# Illustrative compatibility blend\nscore = (0.45 * cosine_similarity\n       + 0.35 * weighted_jaccard\n       + 0.20 * style_alignment)\n# Available domains are reweighted when data is missing.",
    "result": "A local full-stack prototype connecting profile creation, matching, and social features. The repository includes client, API, database, and implementation-status documentation.",
    "limit": "Local prototype. Authentication delivery and production deployment require further integration.",
    "source": "code/server/src/services/compatibility/index.ts"
  },
  {
    "id": "equipment",
    "title": "Equipment Price Prediction",
    "category": "TABULAR ML \u00d7 FEATURE ENGINEERING",
    "desc": "Estimating auction prices from machine history and sale context.",
    "tags": [
      "LightGBM",
      "CatBoost",
      "XGBoost",
      "Pandas"
    ],
    "metric": "0.19284 reported score",
    "repo": "Kaggle-Heavy-Equipment-Price-Prediction-Challenge",
    "problem": "Heavy-equipment prices vary with age, machine type, usage, and sale timing. A useful model must learn these relationships without leaking future information.",
    "built": "A notebook-led regression workflow with feature engineering and comparisons across gradient boosting and random forests.",
    "steps": [
      "Auction records",
      "Clean and engineer features",
      "Train regression models",
      "Validate predictions",
      "Evaluate sale-price error"
    ],
    "example": "Given a machine\u2019s year, type, hours, and auction details, the workflow produces an estimated sale price. The notebooks document the training and model comparisons.",
    "code": "# Illustrative training workflow\nX_train = engineer_features(training_records)\nmodel.fit(X_train, target_log_price)\npredicted_log_price = model.predict(X_valid)\nprice_estimate = np.expm1(predicted_log_price)",
    "result": "The repository README reports a 0.19284 leaderboard score and rank 41 out of 4,620. These are repository-reported competition results, not an independently verified live ranking.",
    "limit": "Historical auction data. Notebook model results should not be confused with a rule-based website calculator.",
    "source": "README.md"
  },
  {
    "id": "unet",
    "title": "Lung Segmentation",
    "category": "COMPUTER VISION \u00d7 DEEP LEARNING",
    "desc": "Teaching a U-Net to isolate lung regions in chest X-rays.",
    "tags": [
      "TensorFlow",
      "Keras",
      "U-Net",
      "Python"
    ],
    "metric": "0.9085 reported Dice",
    "repo": "U-net-",
    "problem": "Pixel-level lung masks can help organize chest X-ray analysis, but require a model to capture both local boundaries and global anatomy.",
    "built": "An encoder\u2013decoder segmentation model with skip connections, paired image-mask preprocessing, and overlap-based evaluation.",
    "steps": [
      "Chest X-ray",
      "Image preprocessing",
      "U-Net encoder / decoder",
      "Predicted mask",
      "Dice and IoU evaluation"
    ],
    "example": "An X-ray passes through the network to produce a pixel probability map. Thresholding creates a lung mask that can be compared with the annotated mask.",
    "code": "# Illustrative inference\nimage = preprocess(chest_xray)\nprobability_map = model.predict(image[None, ...])[0]\nlung_mask = probability_map > 0.5\n# Evaluate mask overlap against ground truth.",
    "result": "The README reports a Dice score of 0.9085 and IoU of 0.8654 for the CHNCXR 100-epoch experiment. Results differ across datasets and training runs.",
    "limit": "Research and educational implementation; not clinically validated.",
    "source": "README.md"
  }
];
