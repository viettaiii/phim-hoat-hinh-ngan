cd "$(dirname "$0")" && cat hdr.txt helpers.js body.js > shots.js && node --check shots.js
