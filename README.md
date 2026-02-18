# HariMitra - AI Crop Disease Detection

<div align="center">
  <h3>🌿 Detect Crop Diseases Instantly with AI</h3>
  <p>A modern, responsive web application for plant disease detection powered by machine learning</p>
</div>

---

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [API Integration](#api-integration)
- [Deployment](#deployment)
- [Usage](#usage)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

---

## ✨ Features

- 🌱 **AI-Powered Detection**: Identifies 38 different plant diseases across 14 crop types
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🎨 **Modern UI/UX**: Clean, farmer-friendly interface with smooth animations
- 🚀 **Fast Results**: Get disease detection results in seconds
- 📊 **Detailed Analysis**: Provides confidence scores and treatment recommendations
- 🔄 **Drag & Drop**: Easy image upload with drag-and-drop support
- ⚡ **Real-time Processing**: Instant analysis using Hugging Face API
- 🌍 **Easy Deployment**: Simple to deploy on various platforms

---

## 🎯 Demo

**Live Demo**: [Add your deployed URL here]

### Supported Crops
🍎 Apple • 🫐 Blueberry • 🍒 Cherry • 🌽 Corn • 🍇 Grape • 🍊 Orange • 🍑 Peach • 🌶️ Pepper • 🥔 Potato • 🫐 Raspberry • 🫘 Soybean • 🎃 Squash • 🍓 Strawberry • 🍅 Tomato

---

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No framework dependencies
- **Google Fonts** - Poppins font family

### Backend/API
- **Hugging Face Spaces** - ML model hosting
- **FastAPI** (optional) - Alternative local backend
- **TensorFlow/Keras** - Machine learning framework

---

## 📁 Project Structure

```
harimitra-web/
│
├── index.html              # Main HTML file
├── styles.css              # Stylesheet
├── script.js               # JavaScript logic and API integration
├── api.py                  # FastAPI backend (optional)
├── requirements.txt        # Python dependencies
├── README.md              # This file
│
└── assets/                # (Optional) Store images/icons
    └── home_page.jpeg
```

---

## 🚀 Setup Instructions

### Option 1: Using Hugging Face Space (Recommended)

1. **Clone or Download** this repository
   ```bash
   git clone https://github.com/your-username/harimitra.git
   cd harimitra
   ```

2. **Configure API URL**
   - Open `script.js`
   - Replace `YOUR_HUGGINGFACE_SPACE_API_URL` with your actual Hugging Face Space API endpoint
   ```javascript
   const API_URL = 'https://your-username-harimitra.hf.space/predict';
   ```

3. **Open in Browser**
   - Simply open `index.html` in your web browser
   - No build process required!

### Option 2: Using Local FastAPI Backend

1. **Install Dependencies**
   ```bash
   pip install -r requirements.txt
   ```

2. **Place Model Files**
   - Copy `trained_model.keras` or `trained_model.h5` to the project directory

3. **Start API Server**
   ```bash
   python api.py
   ```
   Server will run on `http://localhost:8000`

4. **Update API URL in script.js**
   ```javascript
   const API_URL = 'http://localhost:8000/predict';
   ```

5. **Open Web App**
   - Open `index.html` in your browser
   - Or use a local server:
   ```bash
   python -m http.server 8080
   ```
   Then visit `http://localhost:8080`

---

## 🔌 API Integration

### Hugging Face Space Integration

Your model is deployed at: `https://huggingface.co/spaces/sudhir75/Harimitra`

#### API Endpoint
```
POST https://your-username-harimitra.hf.space/predict
```

#### Request Format
```javascript
const formData = new FormData();
formData.append('file', imageFile);

const response = await fetch(API_URL, {
    method: 'POST',
    body: formData
});

const data = await response.json();
```

#### Expected Response
```json
{
    "success": true,
    "prediction": {
        "class_id": 3,
        "class_name": "Apple___healthy",
        "plant": "Apple",
        "condition": "healthy",
        "display_name": "Apple - healthy",
        "confidence": 0.9876,
        "is_healthy": true
    },
    "disease_info": {
        "description": "The plant appears to be healthy...",
        "treatment": "Continue regular care..."
    }
}
```

### Environment Variables (Optional)

For production deployment with authentication:

```bash
# .env file
HF_TOKEN=your_huggingface_token
API_URL=https://your-space.hf.space/predict
```

---

## 🌐 Deployment

### Deploy to GitHub Pages

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/harimitra.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Save and wait for deployment

3. **Access Your Site**
   - `https://your-username.github.io/harimitra/`

### Deploy to Netlify

1. **Create `netlify.toml`**
   ```toml
   [build]
     publish = "."
   
   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

2. **Deploy**
   - Drag and drop project folder to [Netlify](https://app.netlify.com/)
   - Or connect your Git repository

### Deploy to Vercel

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

### Deploy FastAPI Backend (Optional)

#### Render.com
1. Create new Web Service
2. Connect your repository
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn api:app --host 0.0.0.0 --port $PORT`

#### Railway.app
1. Create new project
2. Deploy from GitHub
3. Add `railway.json`:
   ```json
   {
     "build": {
       "builder": "NIXPACKS"
     },
     "deploy": {
       "startCommand": "uvicorn api:app --host 0.0.0.0 --port $PORT"
     }
   }
   ```

---

## 📖 Usage

### For End Users

1. **Visit the Website**
   - Navigate to your deployed URL

2. **Upload Image**
   - Click "Start Detection" or navigate to "Detect Disease"
   - Drag and drop a crop leaf image or browse to select
   - Supported formats: JPG, PNG

3. **Analyze**
   - Click "Analyze Disease" button
   - Wait for AI processing (2-5 seconds)

4. **View Results**
   - See detected disease or healthy status
   - Read confidence score
   - Review treatment recommendations

5. **Analyze Another**
   - Click "Analyze Another Image" to start over

### For Developers

1. **Customize Styling**
   - Edit `styles.css` for colors, fonts, layouts
   - CSS variables in `:root` for easy theming

2. **Modify API Integration**
   - Update `script.js` → `API_URL`
   - Add authentication headers if needed
   - Modify response parsing

3. **Add Features**
   - Batch processing
   - History/results saving
   - User accounts
   - Multi-language support

---

## 🎨 Customization

### Update Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --primary-green: #2e7d32;    /* Main brand color */
    --light-green: #66bb6a;      /* Accents */
    --dark-green: #1b5e20;       /* Dark variant */
    /* ... */
}
```

### Change Logo/Branding

1. Replace leaf icon in HTML:
   ```html
   <span class="leaf-icon">🌿</span>  <!-- Change emoji -->
   ```

2. Update app name:
   ```html
   <span class="logo-text">HariMitra</span>
   ```

### Add More Languages

Create language files and add i18n support:

```javascript
const translations = {
    en: { title: "Detect Crop Diseases Instantly" },
    hi: { title: "तुरंत फसल रोगों का पता लगाएं" }
};
```

---

## 📊 Model Information

- **Model Name**: Harimitra Plant Disease Detection
- **Framework**: TensorFlow/Keras
- **Classes**: 38 disease/healthy combinations
- **Input Size**: 256×256 RGB images
- **Dataset**: New Plant Diseases Dataset (87,900 images)
- **Accuracy**: See training metrics in model repository

---

## 🐛 Troubleshooting

### Common Issues

**1. "Model is warming up" error**
- Wait 30-60 seconds for Hugging Face Space to wake up
- Try the request again

**2. CORS errors**
- Ensure your API endpoint supports CORS
- For local FastAPI, CORS middleware is already configured

**3. Image not uploading**
- Check file size (must be < 10MB)
- Verify file format (JPG or PNG only)

**4. No results shown**
- Check browser console for errors
- Verify API_URL is correctly configured
- Ensure model endpoint is accessible

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Authors

- **Sudhir** - [GitHub Profile](https://github.com/sudhir75)
- Machine Learning Model: [Harimitra on Hugging Face](https://huggingface.co/sudhir75/Harimitra)

---

## 🙏 Acknowledgments

- Dataset: [New Plant Diseases Dataset](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset) by vipoooool
- Hugging Face for model hosting
- TensorFlow/Keras team
- All contributors and supporters

---

## 📞 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/your-username/harimitra/issues)
- **Email**: your.email@example.com
- **Documentation**: [Project Wiki](https://github.com/your-username/harimitra/wiki)

---

<div align="center">
  <p>Made with ❤️ for farmers and agriculture</p>
  <p>🌱 Helping protect crops with AI technology</p>
</div>
