#!/usr/bin/env bash
set -e

echo "=========================================="
echo "  Interactive Resource & File Portal"
echo "  1-Click Setup (Mac/Linux)"
echo "=========================================="
echo ""

# --- Resolve to the directory this script lives in ---
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# --- Check for Node.js ---
if ! command -v node >/dev/null 2>&1; then
  echo "[ERROR] Node.js was not found on this computer."
  echo ""
  echo "Please install Node.js (LTS version) for free from:"
  echo "  https://nodejs.org/"
  echo ""
  echo "On a Mac you can also install it with Homebrew:"
  echo "  brew install node"
  echo ""
  echo "After installing, run this script again: ./setup.sh"
  exit 1
fi

echo "[OK] Node.js found: $(node -v)"

# --- Check for npm ---
if ! command -v npm >/dev/null 2>&1; then
  echo "[ERROR] npm was not found. It should come with Node.js."
  echo "Please reinstall Node.js from https://nodejs.org/"
  exit 1
fi

echo "[OK] npm found: $(npm -v)"
echo ""

# --- Install dependencies ---
echo "Installing dependencies... this may take a minute."
npm install
echo "[OK] Dependencies installed."
echo ""

# --- Build the project ---
echo "Building the production app..."
npm run build
echo "[OK] Build complete."
echo ""

# --- Start the server in the background ---
echo "Starting the server at http://localhost:3000 ..."
npm run start &
SERVER_PID=$!

# Give the server a moment to boot
sleep 4

# --- Open the default browser ---
URL="http://localhost:3000"
if command -v open >/dev/null 2>&1; then
  open "$URL"                       # macOS
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$URL"                   # Linux
else
  echo "Please open your browser manually at $URL"
fi

echo ""
echo "=========================================="
echo "  The app is running at $URL"
echo "  Press CTRL+C to stop the server."
echo "=========================================="

# Keep the script attached to the server so CTRL+C stops it cleanly
wait $SERVER_PID
