from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import tensorflow as tf
from tensorflow import keras
import numpy as np
from PIL import Image
import io
import json
import os
from typing import List, Dict
import uvicorn

# Initialize FastAPI app
app = FastAPI(
    title="Harimitra Plant Disease Detection API",
    description="API for detecting plant diseases using deep learning",
    version="1.0.0"
)

# Configure CORS - Allow your website to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your website domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Class names for the 38 disease classes
CLASS_NAMES = [
    'Apple___Apple_scab',
    'Apple___Black_rot',
    'Apple___Cedar_apple_rust',
    'Apple___healthy',
    'Blueberry___healthy',
    'Cherry_(including_sour)___Powdery_mildew',
    'Cherry_(including_sour)___healthy',
    'Corn_(maize)___Cercospora_leaf_spot Gray_leaf_spot',
    'Corn_(maize)___Common_rust_',
    'Corn_(maize)___Northern_Leaf_Blight',
    'Corn_(maize)___healthy',
    'Grape___Black_rot',
    'Grape___Esca_(Black_Measles)',
    'Grape___Leaf_blight_(Isariopsis_Leaf_Spot)',
    'Grape___healthy',
    'Orange___Haunglongbing_(Citrus_greening)',
    'Peach___Bacterial_spot',
    'Peach___healthy',
    'Pepper,_bell___Bacterial_spot',
    'Pepper,_bell___healthy',
    'Potato___Early_blight',
    'Potato___Late_blight',
    'Potato___healthy',
    'Raspberry___healthy',
    'Soybean___healthy',
    'Squash___Powdery_mildew',
    'Strawberry___Leaf_scorch',
    'Strawberry___healthy',
    'Tomato___Bacterial_spot',
    'Tomato___Early_blight',
    'Tomato___Late_blight',
    'Tomato___Leaf_Mold',
    'Tomato___Septoria_leaf_spot',
    'Tomato___Spider_mites Two-spotted_spider_mite',
    'Tomato___Target_Spot',
    'Tomato___Tomato_Yellow_Leaf_Curl_Virus',
    'Tomato___Tomato_mosaic_virus',
    'Tomato___healthy'
]

# Disease information
DISEASE_INFO = {
    'healthy': {
        'description': 'The plant appears to be healthy with no signs of disease.',
        'treatment': 'Continue regular care and monitoring. Maintain proper watering, fertilization, and pest control practices.',
        'severity': 'none'
    },
    'scab': {
        'description': 'Fungal disease causing dark, scabby lesions on leaves and fruit.',
        'treatment': 'Remove infected leaves, apply fungicide, improve air circulation, and avoid overhead watering.',
        'severity': 'moderate'
    },
    'Black_rot': {
        'description': 'Fungal disease causing circular brown spots with target-like pattern.',
        'treatment': 'Prune infected areas, apply copper-based fungicides, remove fallen debris, and ensure good drainage.',
        'severity': 'severe'
    },
    'rust': {
        'description': 'Fungal disease causing orange/rust-colored pustules on leaves.',
        'treatment': 'Remove infected leaves, apply fungicide, improve air circulation, and remove alternate hosts if applicable.',
        'severity': 'moderate'
    },
    'Powdery_mildew': {
        'description': 'White powdery coating on leaves caused by fungal infection.',
        'treatment': 'Apply sulfur or potassium bicarbonate sprays, improve air circulation, and avoid overhead watering.',
        'severity': 'moderate'
    },
    'blight': {
        'description': 'Fungal or bacterial disease causing rapid browning and death of plant tissues.',
        'treatment': 'Remove infected plants, apply appropriate fungicide/bactericide, rotate crops, and improve drainage.',
        'severity': 'severe'
    },
    'Bacterial_spot': {
        'description': 'Bacterial infection causing dark spots with yellow halos on leaves.',
        'treatment': 'Use copper-based bactericides, remove infected leaves, avoid overhead watering, and practice crop rotation.',
        'severity': 'moderate'
    },
    'leaf_spot': {
        'description': 'Various pathogens causing spotted lesions on leaves.',
        'treatment': 'Remove infected leaves, apply fungicide, improve air circulation, and water at soil level.',
        'severity': 'moderate'
    },
    'mosaic_virus': {
        'description': 'Viral disease causing mottled, mosaic patterns on leaves.',
        'treatment': 'No cure available. Remove infected plants, control aphid vectors, and use disease-resistant varieties.',
        'severity': 'severe'
    },
    'Spider_mites': {
        'description': 'Tiny pests causing stippling and webbing on leaves.',
        'treatment': 'Spray with water, apply insecticidal soap or neem oil, and introduce beneficial predators.',
        'severity': 'moderate'
    },
    'Leaf_Mold': {
        'description': 'Fungal disease causing yellow patches on upper leaf surface with olive-green mold below.',
        'treatment': 'Improve ventilation, reduce humidity, apply fungicides, and remove infected leaves.',
        'severity': 'moderate'
    }
}

# Global variable to store loaded model
model = None

def load_model():
    """Load the trained model (prefer .h5 for compatibility with current Keras)"""
    global model
    try:
        if os.path.exists('trained_model.h5'):
            model = keras.models.load_model('trained_model.h5')
            print("Model loaded successfully (h5 format)")
        elif os.path.exists('trained_model.keras'):
            model = keras.models.load_model('trained_model.keras')
            print("Model loaded successfully (keras format)")
        else:
            raise FileNotFoundError("Model file not found")
    except Exception as e:
        print(f"Error loading model: {str(e)}")
        raise e

def preprocess_image(image: Image.Image) -> np.ndarray:
    """Preprocess image for model prediction (model expects 128x128)"""
    img = image.resize((128, 128))
    # Convert to RGB if needed
    if img.mode != 'RGB':
        img = img.convert('RGB')
    # Convert to array and normalize
    img_array = np.array(img) / 255.0
    # Add batch dimension
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def format_class_name(class_name: str) -> Dict[str, str]:
    """Format class name for better display"""
    parts = class_name.split('___')
    if len(parts) == 2:
        plant = parts[0].replace('_', ' ').replace(',', ' ')
        condition = parts[1].replace('_', ' ')
        return {
            'plant': plant,
            'condition': condition,
            'full_name': f"{plant} - {condition}"
        }
    return {
        'plant': 'Unknown',
        'condition': class_name.replace('_', ' '),
        'full_name': class_name.replace('_', ' ')
    }

def get_disease_info(class_name: str) -> Dict:
    """Get disease information based on class name"""
    class_lower = class_name.lower()
    
    if 'healthy' in class_lower:
        return DISEASE_INFO['healthy']
    
    for key, info in DISEASE_INFO.items():
        if key.lower() in class_lower:
            return info
    
    return {
        'description': 'Disease detected. Please consult with an agricultural expert for proper identification.',
        'treatment': 'Consult with a local agricultural extension office or plant pathologist for treatment recommendations.',
        'severity': 'unknown'
    }

@app.on_event("startup")
async def startup_event():
    """Load model on startup"""
    load_model()

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Harimitra Plant Disease Detection API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "predict": "/predict",
            "health": "/health",
            "classes": "/classes",
            "info": "/info"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "model_loaded": model is not None
    }

@app.get("/classes")
async def get_classes():
    """Get all supported classes"""
    formatted_classes = []
    for class_name in CLASS_NAMES:
        formatted = format_class_name(class_name)
        formatted_classes.append({
            'id': CLASS_NAMES.index(class_name),
            'name': class_name,
            'plant': formatted['plant'],
            'condition': formatted['condition'],
            'display_name': formatted['full_name']
        })
    return {
        "total_classes": len(CLASS_NAMES),
        "classes": formatted_classes
    }

@app.get("/info")
async def get_info():
    """Get API information"""
    return {
        "model": "Harimitra Plant Disease Detection",
        "version": "1.0.0",
        "total_classes": len(CLASS_NAMES),
        "supported_plants": [
            "Apple", "Blueberry", "Cherry", "Corn", "Grape", 
            "Orange", "Peach", "Pepper", "Potato", "Raspberry", 
            "Soybean", "Squash", "Strawberry", "Tomato"
        ],
        "input_format": "Image (JPG, PNG)",
        "input_size": "128x128 pixels (auto-resized)",
        "framework": "TensorFlow/Keras"
    }

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    """
    Predict plant disease from uploaded image
    
    Args:
        file: Image file (JPG, PNG)
    
    Returns:
        JSON response with prediction results
    """
    # Validate model is loaded
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    # Validate file type
    if not file.content_type.startswith('image/'):
        raise HTTPException(status_code=400, detail="File must be an image")
    
    try:
        # Read image file
        contents = await file.read()
        image = Image.open(io.BytesIO(contents))
        
        # Preprocess image
        processed_image = preprocess_image(image)
        
        # Make prediction
        predictions = model.predict(processed_image, verbose=0)
        predicted_class_index = int(np.argmax(predictions[0]))
        confidence = float(np.max(predictions[0]))
        
        # Get class information
        predicted_class = CLASS_NAMES[predicted_class_index]
        formatted_info = format_class_name(predicted_class)
        disease_info = get_disease_info(predicted_class)
        
        # Get top 5 predictions
        top_5_indices = np.argsort(predictions[0])[-5:][::-1]
        top_5_predictions = []
        for idx in top_5_indices:
            class_info = format_class_name(CLASS_NAMES[idx])
            top_5_predictions.append({
                'class_id': int(idx),
                'class_name': CLASS_NAMES[idx],
                'plant': class_info['plant'],
                'condition': class_info['condition'],
                'display_name': class_info['full_name'],
                'confidence': float(predictions[0][idx])
            })
        
        # Prepare response
        response = {
            'success': True,
            'prediction': {
                'class_id': predicted_class_index,
                'class_name': predicted_class,
                'plant': formatted_info['plant'],
                'condition': formatted_info['condition'],
                'display_name': formatted_info['full_name'],
                'confidence': confidence,
                'is_healthy': 'healthy' in predicted_class.lower()
            },
            'disease_info': disease_info,
            'top_5_predictions': top_5_predictions,
            'metadata': {
                'image_size': image.size,
                'image_mode': image.mode
            }
        }
        
        return JSONResponse(content=response)
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

@app.post("/batch-predict")
async def batch_predict(files: List[UploadFile] = File(...)):
    """
    Predict plant diseases from multiple images
    
    Args:
        files: List of image files
    
    Returns:
        JSON response with predictions for all images
    """
    if model is None:
        raise HTTPException(status_code=500, detail="Model not loaded")
    
    if len(files) > 10:
        raise HTTPException(status_code=400, detail="Maximum 10 images allowed per batch")
    
    results = []
    
    for idx, file in enumerate(files):
        try:
            # Read and process image
            contents = await file.read()
            image = Image.open(io.BytesIO(contents))
            processed_image = preprocess_image(image)
            
            # Make prediction
            predictions = model.predict(processed_image, verbose=0)
            predicted_class_index = int(np.argmax(predictions[0]))
            confidence = float(np.max(predictions[0]))
            
            # Get class information
            predicted_class = CLASS_NAMES[predicted_class_index]
            formatted_info = format_class_name(predicted_class)
            
            results.append({
                'file_index': idx,
                'filename': file.filename,
                'success': True,
                'prediction': {
                    'class_name': predicted_class,
                    'display_name': formatted_info['full_name'],
                    'confidence': confidence,
                    'is_healthy': 'healthy' in predicted_class.lower()
                }
            })
        
        except Exception as e:
            results.append({
                'file_index': idx,
                'filename': file.filename,
                'success': False,
                'error': str(e)
            })
    
    return {
        'success': True,
        'total_images': len(files),
        'results': results
    }

if __name__ == "__main__":
    # Run the API server
    uvicorn.run(
        "api:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
