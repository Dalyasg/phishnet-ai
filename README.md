<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# 🤖 PhishNet AI | فيش نت: كاشف التصيّد الذكي

A from-scratch **machine-learning** project. A **Multinomial Naive Bayes** text classifier is trained live in the browser on a labelled bilingual corpus (Arabic + English) of phishing and legitimate messages. Paste any message to get:

- a phishing probability gauge
- an **explanation** of which words pushed the decision (log-likelihood ratios), so the model is *explainable*
- test-set **accuracy, precision, recall** and a **confusion matrix**

**▶ Try it:** https://dalyasg.github.io/phishnet-ai/

## ML pipeline (no libraries)
1. **Pre-processing**: lower-casing, Arabic normalisation (أ/إ/آ → ا, ة → ه, diacritics removed), stop-word removal, **unigrams + bigrams**
2. **Training**: class priors and `P(token | class)` with **Laplace smoothing**
3. **Evaluation**: random 75/25 train/test split; *Re-shuffle & retrain* shows how metrics vary between splits
4. **Inference**: log-space scoring → softmax probability

> The dataset is intentionally small (48 messages) for teaching. The point is to show the full pipeline transparently, not to replace an enterprise mail filter.

## 🐍 Python version (scikit-learn)
The `python/` folder has the same model in Python: **TF-IDF + Multinomial Naive Bayes**, 5-fold cross-validation, a classification report and the top phishing words.
```bash
cd python
pip install -r requirements.txt
python train.py "Urgent: your bank account is locked, click here to verify"
# → phishing probability: 85%
```

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
python/         scikit-learn version (train.py, dataset, requirements)
```

---
Built by **Dalia Alotibi** · AI & Cybersecurity Trainer
