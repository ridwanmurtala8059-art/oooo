#!/bin/bash

# Bot Configuration Verification Script
# Run this to verify all required environment variables are set

echo "🔍 Bot Configuration Verification"
echo "=================================="
echo ""

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if .env exists
if [ ! -f ".env" ]; then
  echo -e "${RED}✗ .env file not found!${NC}"
  exit 1
else
  echo -e "${GREEN}✓ .env file found${NC}"
fi

# Load .env file
set -a
source .env
set +a

# Counter for issues
ISSUES=0

# Required variables
REQUIRED_VARS=(
  "TELEGRAM_BOT_API_TOKEN"
  "MONGODB_URL"
  "WALLET_MASTER_KEY"
  "RESERVE_WALLET"
)

echo ""
echo "Checking Required Variables:"
echo "----------------------------"

for var in "${REQUIRED_VARS[@]}"; do
  if [ -z "${!var}" ]; then
    echo -e "${RED}✗ ${var} is not set${NC}"
    ((ISSUES++))
  else
    # Mask sensitive values
    if [[ "$var" == *"TOKEN"* ]] || [[ "$var" == *"KEY"* ]] || [[ "$var" == *"PRIVATE"* ]] || [[ "$var" == *"PASSWORD"* ]] || [[ "$var" == *"URL"* ]]; then
      value="${!var}"
      if [ ${#value} -gt 10 ]; then
        masked="${value:0:5}...${value: -5}"
      else
        masked="*****"
      fi
      echo -e "${GREEN}✓ ${var} is set${NC} ($masked)"
    else
      echo -e "${GREEN}✓ ${var} is set${NC}"
    fi
  fi
done

# Optional but recommended
OPTIONAL_VARS=(
  "BOT_USERNAME"
  "ADMIN_IDS"
  "BIRD_EVEY_API"
  "JITO_UUID"
)

echo ""
echo "Checking Recommended Variables:"
echo "--------------------------------"

for var in "${OPTIONAL_VARS[@]}"; do
  if [ -z "${!var}" ]; then
    echo -e "${YELLOW}⚠ ${var} is not set (optional)${NC}"
  else
    echo -e "${GREEN}✓ ${var} is set${NC}"
  fi
done

echo ""
echo "=================================="
if [ $ISSUES -eq 0 ]; then
  echo -e "${GREEN}✅ All required variables are configured!${NC}"
  exit 0
else
  echo -e "${RED}❌ ${ISSUES} critical issue(s) found${NC}"
  exit 1
fi
