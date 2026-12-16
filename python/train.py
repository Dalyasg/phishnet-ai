"""PhishNet AI · Dalia Alotibi
Python version of the in-browser classifier: TF-IDF + Multinomial Naive Bayes (scikit-learn).

Run:
    pip install -r requirements.txt
    python train.py
    python train.py "Your parcel is waiting, pay the customs fee here"
"""
import sys
from pathlib import Path

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import classification_report
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

HERE = Path(__file__).parent
df = pd.read_csv(HERE / "dataset.csv")  # label: 1 = phishing, 0 = legitimate

model = make_pipeline(
    TfidfVectorizer(lowercase=True, ngram_range=(1, 2), min_df=1),
    MultinomialNB(alpha=0.5),
)

cv = cross_val_score(model, df.text, df.label, cv=5, scoring="accuracy")
print(f"5-fold accuracy: {cv.mean():.2f} ± {cv.std():.2f}  (n={len(df)})")

X_tr, X_te, y_tr, y_te = train_test_split(df.text, df.label, test_size=0.25, stratify=df.label, random_state=7)
model.fit(X_tr, y_tr)
print(classification_report(y_te, model.predict(X_te), target_names=["legit", "phishing"], zero_division=0))

# The words that push a message most towards "phishing"
model.fit(df.text, df.label)
vec, nb = model.named_steps["tfidfvectorizer"], model.named_steps["multinomialnb"]
ratio = nb.feature_log_prob_[1] - nb.feature_log_prob_[0]
top = ratio.argsort()[::-1][:10]
print("Top phishing signals:", ", ".join(vec.get_feature_names_out()[top]))

for msg in sys.argv[1:]:
    p = model.predict_proba([msg])[0][1]
    print(f"\n{msg!r}\n→ phishing probability: {p:.0%}")
