#!/usr/bin/env bash
# Extract the narration/music track from YOUR copy of the source video so the render can include audio.
# usage: scripts/extract-audio.sh source/video.mp4
set -e
mkdir -p public/audio
ffmpeg -y -i "$1" -vn -c:a libopus -b:a 64k public/audio/narration.ogg
echo "Saved public/audio/narration.ogg  ->  render with:  npx remotion render src/index.ts CrushTimer out/full.mp4 --props='{\"audio\":true,\"captions\":true}'"
