#!/bin/bash
cd "$(dirname "$0")"

echo "Building Finance Tracker app..."
npm run dist 2>/dev/null || true

APP_SOURCE="release/mac-arm64/Finance Tracker.app"
if [ -d "$APP_SOURCE" ]; then
  echo ""
  echo "Copying to Desktop..."
  cp -R "$APP_SOURCE" "$HOME/Desktop/"
  echo "Done! Finance Tracker is now on your Desktop."
  echo "You can also add it to your Dock by dragging it there."
  echo ""
  echo "To add to Applications folder instead, run:"
  echo "  cp -R \"$APP_SOURCE\" /Applications/"
else
  echo "App not found. Run 'npm run dist' first."
fi

read -p "Press Enter to close."
