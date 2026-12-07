#!/bin/zsh
# Double-click in Finder to start the video manager and open it in the browser.
cd "$(dirname "$0")"
source "$HOME/.nvm/nvm.sh" 2>/dev/null
(sleep 1; open http://localhost:4321) &
node server.mjs
