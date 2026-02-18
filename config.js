// config.js - Configuration file for HariMitra
// This file contains all configurable settings for easy deployment

const CONFIG = {
    // ==================== API Configuration ====================
    API_ENDPOINT: 'http://localhost:8000/predict',
    
    // ==================== App Settings ====================
    APP_NAME: 'HariMitra',
    APP_VERSION: '1.0.0',
    
    // ==================== Upload Settings ====================
    MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
    ALLOWED_FILE_TYPES: ['image/jpeg', 'image/jpg', 'image/png'],
    
    // ==================== API Request Settings ====================
    REQUEST_TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3,
    RETRY_DELAY: 2000, // 2 seconds
    
    // ==================== UI Settings ====================
    SHOW_CONFIDENCE_THRESHOLD: 0.5, // Only show results above 50% confidence
    ANIMATION_DURATION: 600, // milliseconds
    
    // ==================== Feature Flags ====================
    FEATURES: {
        BATCH_UPLOAD: false, // Enable multiple image upload
        SAVE_HISTORY: false, // Save analysis history
        DARK_MODE: false, // Dark mode toggle
        LANGUAGE_SELECTOR: false, // Multi-language support
    },
    
    // ==================== Hugging Face Settings (if using HF) ====================
    HUGGINGFACE: {
        SPACE_NAME: 'sudhir75/Harimitra',
        USE_AUTH_TOKEN: false, // Set to true if your space requires authentication
        // Token should be stored in environment variable, not here!
        // TOKEN: process.env.HF_TOKEN
    },
    
    // ==================== Analytics (Optional) ====================
    ANALYTICS: {
        ENABLED: false,
        GOOGLE_ANALYTICS_ID: '', // e.g., 'G-XXXXXXXXXX'
    },
    
    // ==================== Error Messages ====================
    MESSAGES: {
        UPLOAD_ERROR: 'Please upload a valid crop image (JPG or PNG).',
        FILE_SIZE_ERROR: 'File size must be less than 10MB.',
        FILE_TYPE_ERROR: 'Only JPG and PNG images are supported.',
        API_ERROR: 'Unable to analyze image. Please try again.',
        MODEL_LOADING: 'Model is warming up, please wait a few seconds.',
        NETWORK_ERROR: 'Network error. Please check your internet connection.',
        NO_FILE_ERROR: 'Please upload an image first.',
    },
    
    // ==================== Success Messages ====================
    SUCCESS_MESSAGES: {
        ANALYSIS_COMPLETE: 'Analysis complete!',
        UPLOAD_SUCCESS: 'Image uploaded successfully.',
    }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
