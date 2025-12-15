# 💬 Sentiment Analysis System

![Python](https://img.shields.io/badge/Python-3.7+-blue.svg)
![Flask](https://img.shields.io/badge/Flask-2.0+-green.svg)
![NLTK](https://img.shields.io/badge/NLTK-3.8+-orange.svg)
![React](https://img.shields.io/badge/React-18.0+-61DAFB.svg)

<img width="1493" height="885" alt="image" src="https://github.com/user-attachments/assets/423a6117-0b5f-420f-8f22-8b51147df1a4" />


A real-time sentiment analysis web application that classifies text into positive, negative, or neutral categories using Natural Language Processing (NLP) and the NLTK VADER sentiment analyzer.

## 🌟 Overview

This project implements a production-ready sentiment analysis system that processes user-submitted text and provides instant sentiment classification with confidence scores. The system uses VADER (Valence Aware Dictionary and sEntiment Reasoner), a lexicon and rule-based sentiment analysis tool specifically designed for social media text.

## 🎯 Key Features

### Core Functionality
- ✅ **Real-time Sentiment Analysis** - Instant text classification (<100ms response time)
- ✅ **Multi-class Classification** - Positive, Negative, and Neutral sentiment detection
- ✅ **Confidence Scoring** - Percentage-based confidence metrics for each prediction
- ✅ **Detailed Analysis** - Compound scores and individual sentiment breakdowns
- ✅ **Analysis History** - Track and review recent sentiment analyses
- ✅ **Text Preprocessing** - Automated cleaning and normalization pipeline

### Technical Features
- ✅ **NLTK VADER Analyzer** - Industry-standard sentiment analysis
- ✅ **RESTful API** - Clean API design with JSON request/response
- ✅ **CORS Support** - Cross-origin requests enabled
- ✅ **Error Handling** - Comprehensive validation and error management
- ✅ **Responsive UI** - Mobile-friendly React interface
- ✅ **Real-time Statistics** - Live sentiment distribution tracking

## 🛠️ Tech Stack

### Backend
- **Python 3.7+** - Core programming language
- **Flask 2.0+** - Lightweight web framework
- **NLTK 3.8+** - Natural Language Toolkit for text processing
- **VADER Sentiment** - Sentiment intensity analyzer
- **Flask-CORS** - Cross-origin resource sharing
- **Regular Expressions (re)** - Text preprocessing

### Frontend
- **React 18+** - Modern UI framework
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Beautiful icon library
- **Fetch API** - Asynchronous HTTP requests

### NLP Techniques
- **Sentiment Analysis** - VADER lexicon-based approach
- **Text Preprocessing** - Lowercasing, URL removal, special character filtering
- **Polarity Scoring** - Compound sentiment score calculation
- **Confidence Metrics** - Statistical confidence estimation


### API Usage

#### Analyze Sentiment
```bash
curl -X POST http://127.0.0.1:5000/api/sentiment \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I absolutely love this product! It exceeded all my expectations."
  }'
```

#### Response Format
```json
{
  "sentiment": "positive",
  "confidence": 87.45,
  "scores": {
    "neg": 0.0,
    "neu": 0.254,
    "pos": 0.746,
    "compound": 0.8745
  },
  "explanation": "The text shows positive sentiment with 87.5% confidence.",
  "emoji": "😊",
  "intensity": "strong",
  "detailed_scores": {
    "positive": 75,
    "negative": 0,
    "neutral": 25
  }
}
```

### Python API Usage

```python
import requests

text = "This is amazing!"
response = requests.post(
    'http://127.0.0.1:5000/api/sentiment',
    json={'text': text}
)
result = response.json()
print(f"Sentiment: {result['sentiment']}")
print(f"Confidence: {result['confidence']}%")
```

### JavaScript/React Usage

```javascript
const analyzeSentiment = async (text) => {
  const response = await fetch('http://127.0.0.1:5000/api/sentiment', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text })
  });
  
  const result = await response.json();
  console.log('Sentiment:', result.sentiment);
  console.log('Confidence:', result.confidence + '%');
  return result;
};
```

## 🧠 Algorithm Explanation

### VADER Sentiment Analysis

**VADER (Valence Aware Dictionary and sEntiment Reasoner)** is a lexicon and rule-based sentiment analysis tool specifically attuned to sentiments expressed in social media.

#### How It Works

1. **Lexicon-Based Approach**
   ```python
   # VADER uses a pre-built sentiment lexicon
   # Each word/phrase has a sentiment score (-4 to +4)
   # Example:
   #   "excellent" → +3.0
   #   "terrible" → -3.0
   #   "okay" → +0.5
   ```

2. **Text Preprocessing**
   ```python
   def preprocess_text(text):
       text = text.lower()                          # Lowercase
       text = re.sub(r'http\S+', '', text)          # Remove URLs
       text = re.sub(r'[^a-zA-Z\s]', '', text)      # Remove special chars
       return text.strip()
   ```

3. **Sentiment Scoring**
   ```python
   scores = sia.polarity_scores(text)
   # Returns:
   # {
   #   'neg': 0.0,      # Negative proportion (0-1)
   #   'neu': 0.254,    # Neutral proportion (0-1)
   #   'pos': 0.746,    # Positive proportion (0-1)
   #   'compound': 0.8745  # Overall score (-1 to +1)
   # }
   ```

4. **Classification Logic**
   ```python
   compound = scores['compound']
   
   if compound >= 0.05:
       sentiment = 'positive'
   elif compound <= -0.05:
       sentiment = 'negative'
   else:
       sentiment = 'neutral'
   
   confidence = abs(compound) * 100  # Convert to percentage
   ```

### VADER Advantages

- **No Training Required** - Uses pre-built lexicon
- **Fast Processing** - Real-time analysis
- **Context Aware** - Handles negations, intensifiers, emojis
- **Social Media Optimized** - Works well with informal text
- **Generalizable** - No domain-specific training needed

### Sentiment Classification Thresholds

```
Compound Score    Sentiment      Confidence
─────────────────────────────────────────────
   >= 0.05        Positive       High
0.05 to -0.05     Neutral        Medium  
  <= -0.05        Negative       High
```
