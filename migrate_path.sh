#!/bin/bash

# Folder Renaming Migration Script
OLD_PATH="/Users/jeremy/Documents/gemini-consulting-org"
NEW_PATH="/Users/jeremy/Documents/Jeremy AI Lab"

echo "Starting path migration from $OLD_PATH to $NEW_PATH..."

# 1. Update config files (Done, but double check)
sed -i '' "s|$OLD_PATH|$NEW_PATH|g" "$OLD_PATH/config.json"
sed -i '' "s|$OLD_PATH|$NEW_PATH|g" "$OLD_PATH/mcp_config.json"

# 2. Update .env files if any
find "$OLD_PATH" -name ".env*" -not -path "*/node_modules/*" -exec sed -i '' "s|$OLD_PATH|$NEW_PATH|g" {} +

# 3. Update build artifacts if necessary
if [ -f "$OLD_PATH/Local_Leaning/.next/required-server-files.json" ]; then
    sed -i '' "s|$OLD_PATH|$NEW_PATH|g" "$OLD_PATH/Local_Leaning/.next/required-server-files.json"
fi

echo "Migration complete. Please rename the folder manually to 'Jeremy AI Lab' then restart the agent."
