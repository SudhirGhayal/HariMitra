#!/bin/bash
# HariMitra - Run both API and frontend

cd "$(dirname "$0")"

echo "Starting HariMitra..."
echo ""

# Free port 8000 if in use (macOS)
if lsof -i :8000 -t >/dev/null 2>&1; then
  echo "Stopping existing process on port 8000..."
  lsof -i :8000 -t | xargs kill -9 2>/dev/null || true
  sleep 2
fi

# Start API in background (port 8000)
echo "[1/2] Starting API server on http://localhost:8000"
python3 api.py &
API_PID=$!

# Wait for API to be ready
echo "    Waiting for model to load (may take 20-30 seconds)..."
for i in {1..40}; do
  if curl -s http://localhost:8000/health > /dev/null 2>&1; then
    echo "    API is ready."
    break
  fi
  sleep 1
done

# Start frontend server (port 8080)
echo ""
echo "[2/2] Starting frontend on http://localhost:8080"
python3 -m http.server 8080 &
FRONT_PID=$!

echo ""
echo "=========================================="
echo "  HariMitra is running!"
echo "  Open in browser: http://localhost:8080"
echo "  API docs:         http://localhost:8000/docs"
echo "=========================================="
echo "Press Ctrl+C to stop both servers."
echo ""

# Wait for Ctrl+C
trap "kill $API_PID $FRONT_PID 2>/dev/null; exit" INT TERM
wait
