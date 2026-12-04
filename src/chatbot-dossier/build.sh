#!/bin/sh
# One command: 새벽 세 시의 친구 (Halftone Dossier). Needs the Lemo-Opuscar library (core tier) and ffmpeg 7+.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/home/claude/skills_ext/lemo-opuscar}; export LIB
PY="$LIB/.venv/bin/python"
python3 "$HERE/tools/captions.py"
cd "$LIB"
node core/render/events.mjs "$HERE"
"$PY" "$HERE/mix.py"
node core/render/video.mjs "$HERE" --fps 30 --workers 2 --out "$HERE/out/video.mp4"
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/chatbot-dossier.mp4" 30 0
