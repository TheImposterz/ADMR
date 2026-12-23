#!/bin/sh
# Copy the plugin into this vault. Then enable it in Obsidian: Settings > Community plugins.
set -e
root=$(cd "$(dirname "$0")/.." && pwd)
mkdir -p "$root/.obsidian/plugins/admr-variables"
for f in manifest.json main.js styles.css; do
  cat "$root/obsidian-plugin/admr-variables/$f" > "$root/.obsidian/plugins/admr-variables/$f"
done
echo "Installed. In Obsidian: Settings > Community plugins > turn off restricted mode > enable ADMR Variables."
