#!/bin/bash
# 🚀 CoupleFriendly Deployment Automation Script
# Run this after creating GitHub repo and getting the URL

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
REPO_URL=""
USERNAME=""

echo -e "${BLUE}🎬 CoupleFriendly - Global Deployment Setup${NC}"
echo "==========================================="
echo ""

# Step 1: Get GitHub URL
echo -e "${YELLOW}STEP 1: GitHub Repository${NC}"
read -p "Enter your GitHub repository URL (e.g., https://github.com/username/couplefriendly.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
  echo "Error: Repository URL is required"
  exit 1
fi

cd "c:\Users\hp\Downloads\CoupleFriendly"

# Step 2: Push to GitHub
echo -e "\n${YELLOW}STEP 2: Pushing Code to GitHub${NC}"
echo "Running: git remote add origin $REPO_URL"
git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main

if [ $? -eq 0 ]; then
  echo -e "${GREEN}✓ Code pushed to GitHub successfully!${NC}"
else
  echo "Error: Failed to push to GitHub"
  exit 1
fi

echo ""
echo -e "${BLUE}=========================================${NC}"
echo -e "${GREEN}✓ Code is on GitHub!${NC}"
echo -e "${BLUE}=========================================${NC}"
echo ""
echo "Next steps:"
echo "1. Go to https://render.com"
echo "2. Create new Web Service"
echo "3. Select your couplefriendly repository"
echo "4. Configure backend (root: server, start: node server.js)"
echo "5. Add env vars: FRONTEND_URL, NODE_ENV"
echo ""
echo "Then:"
echo "1. Go to https://vercel.com"  
echo "2. Import couplefriendly project"
echo "3. Configure frontend (root: client)"
echo "4. Add env var: REACT_APP_API_URL"
echo ""
echo -e "${GREEN}Good luck! 🎬💕${NC}"
