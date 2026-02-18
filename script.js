// ==================== Configuration ====================
// Use Hugging Face Space API (Gradio) - no local model needed
const USE_HUGGINGFACE_API = true;
const HF_SPACE = 'sudhir75/Harimitra';
// Local FastAPI backend (when USE_HUGGINGFACE_API is false)
const API_URL = 'http://localhost:8000/predict';

// ==================== Global Variables ====================
let selectedFile = null;

// Class names mapping (38 classes from your model)
const CLASS_NAMES = [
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
];

// Disease information database
const DISEASE_INFO = {
    'healthy': {
        description: 'The plant appears to be healthy with no signs of disease.',
        treatment: 'Continue regular care and monitoring. Maintain proper watering, fertilization, and pest control practices.'
    },
    'scab': {
        description: 'Fungal disease causing dark, scabby lesions on leaves and fruit.',
        treatment: 'Remove infected leaves, apply fungicide, improve air circulation, and avoid overhead watering.'
    },
    'Black_rot': {
        description: 'Fungal disease causing circular brown spots with target-like pattern.',
        treatment: 'Prune infected areas, apply copper-based fungicides, remove fallen debris, and ensure good drainage.'
    },
    'rust': {
        description: 'Fungal disease causing orange/rust-colored pustules on leaves.',
        treatment: 'Remove infected leaves, apply fungicide, improve air circulation, and remove alternate hosts if applicable.'
    },
    'Powdery_mildew': {
        description: 'White powdery coating on leaves caused by fungal infection.',
        treatment: 'Apply sulfur or potassium bicarbonate sprays, improve air circulation, and avoid overhead watering.'
    },
    'blight': {
        description: 'Fungal or bacterial disease causing rapid browning and death of plant tissues.',
        treatment: 'Remove infected plants, apply appropriate fungicide/bactericide, rotate crops, and improve drainage.'
    },
    'Bacterial_spot': {
        description: 'Bacterial infection causing dark spots with yellow halos on leaves.',
        treatment: 'Use copper-based bactericides, remove infected leaves, avoid overhead watering, and practice crop rotation.'
    },
    'leaf_spot': {
        description: 'Various pathogens causing spotted lesions on leaves.',
        treatment: 'Remove infected leaves, apply fungicide, improve air circulation, and water at soil level.'
    },
    'mosaic_virus': {
        description: 'Viral disease causing mottled, mosaic patterns on leaves.',
        treatment: 'No cure available. Remove infected plants, control aphid vectors, and use disease-resistant varieties.'
    },
    'Spider_mites': {
        description: 'Tiny pests causing stippling and webbing on leaves.',
        treatment: 'Spray with water, apply insecticidal soap or neem oil, and introduce beneficial predators.'
    },
    'Leaf_Mold': {
        description: 'Fungal disease causing yellow patches on upper leaf surface with olive-green mold below.',
        treatment: 'Improve ventilation, reduce humidity, apply fungicides, and remove infected leaves.'
    },
    'Leaf_scorch': {
        description: 'Brown, dried leaf edges caused by environmental stress or disease.',
        treatment: 'Ensure proper watering, improve drainage, mulch around plants, and remove severely affected leaves.'
    },
    'Septoria': {
        description: 'Fungal disease causing small circular spots with gray centers on leaves.',
        treatment: 'Remove infected leaves, apply fungicide, avoid overhead watering, and practice crop rotation.'
    },
    'Target_Spot': {
        description: 'Fungal disease creating concentric ring patterns on leaves.',
        treatment: 'Remove infected foliage, apply appropriate fungicides, and ensure good air circulation.'
    },
    'Curl_Virus': {
        description: 'Viral disease causing leaf curling and yellowing.',
        treatment: 'Remove infected plants, control whitefly vectors, and use disease-resistant varieties.'
    },
    'Haunglongbing': {
        description: 'Bacterial disease spread by insects, also known as citrus greening.',
        treatment: 'Remove infected trees, control insect vectors, and plant disease-free nursery stock.'
    },
    'Esca': {
        description: 'Complex fungal disease affecting grapevines, causing leaf discoloration.',
        treatment: 'Prune infected wood, apply protective fungicides, and maintain vine health through proper nutrition.'
    },
    'Cercospora': {
        description: 'Fungal disease causing gray spots with purple borders on corn leaves.',
        treatment: 'Plant resistant varieties, rotate crops, and apply fungicides if necessary.'
    }
};

// ==================== DOM Elements ====================
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const imagePreview = document.getElementById('imagePreview');
const previewContainer = document.getElementById('previewContainer');
const loadingContainer = document.getElementById('loadingContainer');
const resultsContainer = document.getElementById('resultsContainer');
const errorContainer = document.getElementById('errorContainer');

// ==================== Event Listeners ====================
document.addEventListener('DOMContentLoaded', () => {
    // File input change
    fileInput.addEventListener('change', handleFileSelect);

    // Drag and drop
    uploadArea.addEventListener('click', () => fileInput.click());
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);

    // Smooth scroll for navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            // Update active link
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
            
            // Smooth scroll
            targetElement.scrollIntoView({ behavior: 'smooth' });
        });
    });
});

// ==================== File Handling Functions ====================
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file && validateFile(file)) {
        selectedFile = file;
        displayImagePreview(file);
    }
}

function handleDragOver(e) {
    e.preventDefault();
    uploadArea.classList.add('dragover');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
}

function handleDrop(e) {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file && validateFile(file)) {
        selectedFile = file;
        fileInput.files = e.dataTransfer.files;
        displayImagePreview(file);
    }
}

function validateFile(file) {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const maxSize = 10 * 1024 * 1024; // 10MB

    if (!validTypes.includes(file.type)) {
        showError('Invalid File Type', 'Please upload a JPG or PNG image.');
        return false;
    }

    if (file.size > maxSize) {
        showError('File Too Large', 'Please upload an image smaller than 10MB.');
        return false;
    }

    return true;
}

function displayImagePreview(file) {
    const reader = new FileReader();
    
    reader.onload = (e) => {
        imagePreview.src = e.target.result;
        uploadArea.style.display = 'none';
        previewContainer.style.display = 'block';
        resultsContainer.style.display = 'none';
        errorContainer.style.display = 'none';
    };
    
    reader.readAsDataURL(file);
}

function removeImage() {
    selectedFile = null;
    fileInput.value = '';
    imagePreview.src = '';
    uploadArea.style.display = 'block';
    previewContainer.style.display = 'none';
    resultsContainer.style.display = 'none';
    errorContainer.style.display = 'none';
}

// ==================== Analysis Functions ====================
async function analyzeImage() {
    if (!selectedFile) {
        showError('No Image Selected', 'Please upload a crop image first.');
        return;
    }

    // Show loading state
    previewContainer.style.display = 'none';
    loadingContainer.style.display = 'block';
    resultsContainer.style.display = 'none';
    errorContainer.style.display = 'none';

    try {
        let data;

        if (USE_HUGGINGFACE_API) {
            // Use Hugging Face Gradio Space API (plain fetch - no module import)
            const result = await callGradioPredict(selectedFile);
            data = gradioResultToOurFormat(result);
        } else {
            // Local FastAPI backend
            const formData = new FormData();
            formData.append('file', selectedFile);
            const response = await fetch(API_URL, {
                method: 'POST',
                body: formData
            });
            if (!response.ok) {
                if (response.status === 503) {
                    throw new Error('Model is warming up, please wait a few seconds and try again.');
                }
                throw new Error(`Server error: ${response.status}`);
            }
            data = await response.json();
        }

        displayResults(data);

    } catch (error) {
        console.error('Analysis error:', error);
        handleAnalysisError(error);
    }
}

/** Read file as base64 string */
function readFileAsBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result;
            const base64 = dataUrl.split(',')[1] || '';
            resolve(base64);
        };
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

/**
 * Call Hugging Face Gradio Space API using plain fetch (no external deps)
 */
async function callGradioPredict(file) {
    // Gradio 6 uses /gradio_api prefix on HF Spaces
    const baseUrl = 'https://sudhir75-harimitra.hf.space';
    const apiUrl = baseUrl + '/gradio_api';

    // Image input accepts url (including data:image/...;base64,...)
    const base64 = await readFileAsBase64(file);
    const mime = file.type || 'image/jpeg';
    const fileRef = { url: 'data:' + mime + ';base64,' + base64, meta: { _type: 'gradio.FileData' } };

    // Submit prediction (Gradio 6 API)
    const predictRes = await fetch(apiUrl + '/call/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: [fileRef] })
    });
    if (!predictRes.ok) {
        if (predictRes.status === 503) throw new Error('Model is warming up. Please wait 30-60 seconds.');
        throw new Error('Predict failed: ' + predictRes.status);
    }

    const predictData = await predictRes.json();
    const eventId = predictData.event_id ?? predictData.eventId;
    if (!eventId) throw new Error('No event ID from API');

    // Get result via SSE
    const sseRes = await fetch(apiUrl + '/call/predict/' + eventId);
    if (!sseRes.ok) throw new Error('Could not get prediction result');

    const text = await sseRes.text();
    const completeMatch = text.match(/event:\s*complete\s*\ndata:\s*(\[.*?\])/s);
    if (!completeMatch) {
        const errMatch = text.match(/event:\s*error\s*\ndata:\s*(.+)/);
        if (errMatch) throw new Error(errMatch[1].trim());
        throw new Error('No result in response');
    }

    try {
        return { data: JSON.parse(completeMatch[1]) };
    } catch {
        throw new Error('Invalid result format');
    }
}

/** Convert Gradio API response to our display format */
function gradioResultToOurFormat(result) {
    const raw = result?.data ?? result;
    if (!Array.isArray(raw)) return { prediction: { class_name: 'Unknown', confidence: 0, is_healthy: false } };

    let className, confidence = 0.9, isHealthy = false;

    if (typeof raw[0] === 'string') {
        const str = raw[0];

        // Parse HF Space format: "Most likely: Plant - Condition Confidence: X.XX%"
        const mostLikelyMatch = str.match(/Most likely:\s*(.+?)\s+Confidence:\s*(\d+(?:\.\d+)?)\s*%/i);
        if (mostLikelyMatch) {
            className = mostLikelyMatch[1].trim();  // e.g. "Corn (maize) - Common rust"
            confidence = parseFloat(mostLikelyMatch[2]) / 100;
            const conditionPart = className.split(/\s*-\s*/).pop() || '';
            isHealthy = conditionPart.trim().toLowerCase() === 'healthy';
        } else {
            const pctMatch = str.match(/(\d+(?:\.\d+)?)\s*%/);
            if (pctMatch) confidence = parseFloat(pctMatch[1]) / 100;
            const dashMatch = str.match(/([A-Za-z][^.]+?\s*-\s*[A-Za-z][^(\d]*?)(?:\s*\(|$|Confidence)/);
            className = dashMatch ? dashMatch[1].trim() : str.replace(/\s*\([^)]*\)\s*$/g, '').trim();
            const conditionPart = className.split(/\s*-\s*/).pop() || '';
            isHealthy = conditionPart.trim().toLowerCase() === 'healthy';
        }
    } else if (typeof raw[1] === 'number') {
        className = String(raw[0]);
        confidence = raw[1];
        isHealthy = className.toLowerCase().includes('healthy');
    } else if (raw[0] && typeof raw[0] === 'object') {
        const obj = raw[0];
        className = obj.class_name ?? obj.className ?? obj.label ?? 'Unknown';
        confidence = obj.confidence ?? obj.confidence_score ?? 0.9;
        isHealthy = className.toLowerCase().includes('healthy');
    } else {
        className = String(raw[0] ?? 'Unknown');
    }

    return {
        prediction: {
            class_name: className,
            confidence: confidence,
            is_healthy: isHealthy
        }
    };
}

function displayResults(data) {
    // Hide loading, show results
    loadingContainer.style.display = 'none';
    resultsContainer.style.display = 'block';

    // Extract prediction data
    const prediction = data.prediction || data;
    const className = prediction.class_name || prediction.className;
    const confidence = prediction.confidence || prediction.confidence_score || 0;
    const isHealthy = prediction.is_healthy !== undefined ? prediction.is_healthy : className.toLowerCase().includes('healthy');

    // Format class name
    const formattedInfo = formatClassName(className);
    
    // Get disease info
    const diseaseInfo = getDiseaseInfo(className);

    // Update health badge
    const healthBadge = document.getElementById('healthBadge');
    const resultsCard = document.querySelector('.results-card');
    
    if (isHealthy) {
        healthBadge.innerHTML = '<span class="badge-icon">🟢</span><span class="badge-text">Healthy</span>';
        healthBadge.className = 'health-badge healthy';
        resultsCard.classList.remove('disease');
    } else {
        healthBadge.innerHTML = '<span class="badge-icon">🔴</span><span class="badge-text">Disease Detected</span>';
        healthBadge.className = 'health-badge diseased';
        resultsCard.classList.add('disease');
    }

    // Update result details
    document.getElementById('plantType').textContent = formattedInfo.plant;
    document.getElementById('condition').textContent = formattedInfo.condition;
    
    // Update confidence
    const confidencePercent = (confidence * 100).toFixed(2);
    document.getElementById('confidenceText').textContent = `${confidencePercent}%`;
    document.getElementById('confidenceFill').style.width = `${confidencePercent}%`;

    // Update disease info
    document.getElementById('diseaseDescription').textContent = diseaseInfo.description;
    document.getElementById('treatmentInfo').textContent = diseaseInfo.treatment;
}

function handleAnalysisError(error) {
    loadingContainer.style.display = 'none';
    errorContainer.style.display = 'block';

    const errorTitle = document.getElementById('errorTitle');
    const errorMessage = document.getElementById('errorMessage');

    const msg = (error.message || '').toLowerCase();
    if (msg.includes('warming up') || msg.includes('503') || msg.includes('loading')) {
        errorTitle.textContent = 'Model is Loading';
        errorMessage.textContent = 'The Hugging Face model is waking up. Please wait 30–60 seconds and try again.';
    } else if (msg.includes('failed to fetch') || msg.includes('networkerror') || msg.includes('cors')) {
        errorTitle.textContent = 'Connection Error';
        errorMessage.textContent = 'Unable to connect to Hugging Face. Check your internet and try again. (Tip: serve the page with a local server, e.g. python -m http.server 8080)';
    } else if (msg.includes('rate limit')) {
        errorTitle.textContent = 'Rate Limited';
        errorMessage.textContent = 'Too many requests. Please wait a few minutes before trying again.';
    } else {
        errorTitle.textContent = 'Analysis Failed';
        errorMessage.textContent = error.message || 'An unexpected error occurred. Please try again.';
    }
}

function showError(title, message) {
    errorContainer.style.display = 'block';
    uploadArea.style.display = 'none';
    previewContainer.style.display = 'none';
    loadingContainer.style.display = 'none';
    resultsContainer.style.display = 'none';

    document.getElementById('errorTitle').textContent = title;
    document.getElementById('errorMessage').textContent = message;
}

// ==================== Helper Functions ====================
function formatClassName(className) {
    // Handle "Plant - Condition" (Gradio format) or "Plant___Condition" (model format)
    let parts = className.split('___');
    if (parts.length === 1 && className.includes(' - ')) {
        parts = className.split(/\s+-\s+/);
    }
    if (parts.length >= 2) {
        const plant = parts[0].replace(/_/g, ' ').trim();
        const condition = parts[1].replace(/_/g, ' ').trim();
        return {
            plant: plant,
            condition: condition,
            fullName: `${plant} - ${condition}`
        };
    }
    return {
        plant: 'Unknown',
        condition: className.replace(/_/g, ' ').trim(),
        fullName: className.replace(/_/g, ' ').trim()
    };
}

function getDiseaseInfo(className) {
    const classLower = className.toLowerCase();
    
    if (classLower.includes('healthy')) {
        return DISEASE_INFO['healthy'];
    }
    
    for (const [key, info] of Object.entries(DISEASE_INFO)) {
        if (classLower.includes(key.toLowerCase())) {
            return info;
        }
    }
    
    return {
        description: 'Disease detected. Please consult with an agricultural expert for proper identification.',
        treatment: 'Consult with a local agricultural extension office or plant pathologist for treatment recommendations.'
    };
}

function analyzeAnother() {
    removeImage();
}

function retryAnalysis() {
    errorContainer.style.display = 'none';
    previewContainer.style.display = 'block';
}

function scrollToDetect() {
    const detectSection = document.getElementById('detect');
    detectSection.scrollIntoView({ behavior: 'smooth' });
}

// ==================== Intersection Observer for Animations ====================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.about-card, .detection-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});
