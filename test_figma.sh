#!/bin/bash
export FIGMA_API_KEY=${FIGMA_ACCESS_TOKEN}
npx -y figma-developer-mcp > stdout.log 2> stderr.log &
PID=$!
sleep 5
kill $PID
