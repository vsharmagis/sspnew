#!/bin/bash
# Deploy SAI Super Pack to Netlify - Complete Automation Script
# Run this script to deploy your site

echo "🚀 SAI Super Pack - Netlify Deployment Script"
echo "=============================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Verify git status
echo -e "${BLUE}Step 1: Checking git status...${NC}"
if ! git status &> /dev/null; then
    echo "❌ Not a git repository. Run 'git init' first."
    exit 1
fi
echo -e "${GREEN}✓ Git repository found${NC}"
echo ""

# Step 2: Check for uncommitted changes
echo -e "${BLUE}Step 2: Checking for uncommitted changes...${NC}"
if ! git diff-index --quiet HEAD --; then
    echo "⚠️  Uncommitted changes found. Committing..."
    git add .
    git commit -m "Deployment updates: $(date '+%Y-%m-%d %H:%M:%S')"
fi
echo -e "${GREEN}✓ All changes committed${NC}"
echo ""

# Step 3: Verify production build
echo -e "${BLUE}Step 3: Verifying production build...${NC}"
if [ ! -d "dist" ]; then
    echo "⚠️  dist folder not found. Running build..."
    npm run build
fi
echo -e "${GREEN}✓ Production build ready${NC}"
echo ""

# Step 4: Display deployment info
echo -e "${BLUE}Step 4: Deployment Information${NC}"
echo "Repository: $(git remote get-url origin 2>/dev/null || echo 'No remote set')"
echo "Current branch: $(git branch --show-current)"
echo "Latest commit: $(git log -1 --pretty=format:'%h - %s')"
echo "Build size: $(du -sh dist 2>/dev/null | cut -f1)"
echo ""

# Step 5: Push to GitHub
echo -e "${YELLOW}Step 5: Ready to push to GitHub${NC}"
echo "Run: git push -u origin main"
echo ""

# Step 6: Deployment instructions
echo -e "${YELLOW}Step 6: Deploy on Netlify${NC}"
echo ""
echo "Option A - Via Netlify UI (Recommended):"
echo "  1. Go to https://netlify.com"
echo "  2. Click 'New site from Git'"
echo "  3. Select your GitHub repository"
echo "  4. Netlify auto-configures from netlify.toml"
echo "  5. Click 'Deploy Site'"
echo ""
echo "Option B - Via Netlify CLI:"
echo "  1. npm install -g netlify-cli"
echo "  2. netlify login"
echo "  3. netlify deploy --prod"
echo ""

echo -e "${GREEN}==========================================${NC}"
echo -e "${GREEN}Deployment preparation complete! 🎉${NC}"
echo -e "${GREEN}==========================================${NC}"
