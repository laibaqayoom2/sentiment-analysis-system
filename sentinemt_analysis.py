from flask import Flask, request, jsonify
from flask_cors import CORS
import nltk
from nltk.sentiment import SentimentIntensityAnalyzer
import re

app = Flask(__name__)
CORS(app)

# Download required NLTK data (run once)
nltk.download('vader_lexicon')

sia = SentimentIntensityAnalyzer()

def preprocess_text(text):
    """Clean and preprocess text"""
    text = text.lower()
    text = re.sub(r'http\S+|www\S+|https\S+', '', text)
    text = re.sub(r'[^a-zA-Z\s]', '', text)
    return text.strip()

@app.route('/api/sentiment', methods=['POST'])
def analyze_sentiment():
    try:
        data = request.json
        text = data.get('text', '')
        
        if not text:
            return jsonify({'error': 'No text provided'}), 400
        
        # Preprocess
        clean_text = preprocess_text(text)
        
        # Analyze sentiment
        scores = sia.polarity_scores(clean_text)
        compound = scores['compound']
        
        # Determine sentiment
        if compound >= 0.05:
            sentiment = 'positive'
        elif compound <= -0.05:
            sentiment = 'negative'
        else:
            sentiment = 'neutral'
        
        confidence = abs(compound) * 100
        
        return jsonify({
            'sentiment': sentiment,
            'confidence': round(confidence, 2),
            'scores': scores,
            'explanation': f'The text shows {sentiment} sentiment with {confidence:.1f}% confidence.'
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
