#!/bin/bash

# Ensure bun is in the PATH
export PATH="$HOME/.bun/bin:$PATH"

# Navigate to the directory containing components.json
cd apps/docs || { echo "Failed to navigate to apps/docs"; exit 1; }

echo "Installing all shadcn UI components..."

# Use the --all flag to install every component, and --yes to bypass prompts
npx shadcn@latest add --all --yes

echo "Installation complete!"
