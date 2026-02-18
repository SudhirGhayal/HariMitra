# How to Run HariMitra

## Quick start (both API + frontend)

```bash
# 1. Install dependencies (one time)
pip3 install -r requirements.txt

# 2. Run everything
chmod +x run.sh   # one time
./run.sh
```

Then open **http://localhost:8080** in your browser.

---

## Run manually

**Terminal 1 – API (port 8000)**  
```bash
cd /path/to/files
python3 api.py
```
Wait until you see: `Application startup complete.`

**Terminal 2 – Frontend (port 8080)**  
```bash
cd /path/to/files
python3 -m http.server 8080
```

Open **http://localhost:8080** in your browser.

---

## Requirements

- **Python 3** with packages from `requirements.txt`
- **Model file**: `trained_model.h5` (or `trained_model.keras`) in the project folder

The app uses `trained_model.h5` first for compatibility with current Keras/TensorFlow.
