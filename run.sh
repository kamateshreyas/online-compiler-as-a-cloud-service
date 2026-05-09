#!/bin/bash
# Simple starter for macOS / Linux development (not for production)

echo "Stopping any running Node servers..."
killall node 2>/dev/null || true

echo "Starting Controller Tier..."
node controller-tier/server.js &
sleep 2

echo "Starting Compiler Server 1..."
node compilation-tier/compilerServer1.js &
sleep 1

echo "Starting Compiler Server 2..."
node compilation-tier/compilerServer2.js &
sleep 1

echo "Opening UI start page..."
# tries to open the start page in default browser (macOS 'open', Linux 'xdg-open')
if command -v open >/dev/null; then
  open ui-tier/start.html
elif command -v xdg-open >/dev/null; then
  xdg-open ui-tier/start.html
else
  echo "Open ui-tier/start.html manually in your browser."
fi

echo "System Started Successfully!"
