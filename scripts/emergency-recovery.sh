#!/bin/bash

# Emergency Recovery Script for 504 Errors
# Use this if 504 errors return

echo "==================================="
echo "NeuroFlow Emergency Recovery"
echo "==================================="
echo ""

# Step 1: Check current status
echo "Step 1: Checking current status..."
pm2 status | grep neuroflow
echo ""

# Step 2: Clean rebuild
echo "Step 2: Performing clean rebuild..."
cd /home/yamz/sites/NeuroFlow

echo "   - Removing old build..."
rm -rf .next

echo "   - Building application..."
npm run build

if [ $? -eq 0 ]; then
    echo "   ✓ Build successful"
else
    echo "   ⚠️  Build failed! Check errors above."
    exit 1
fi
echo ""

# Step 3: Restart PM2
echo "Step 3: Restarting PM2 service..."
pm2 restart neuroflow --update-env

if [ $? -eq 0 ]; then
    echo "   ✓ PM2 restart successful"
else
    echo "   ⚠️  PM2 restart failed!"
    exit 1
fi
echo ""

# Step 4: Wait for application to start
echo "Step 4: Waiting for application to start (10 seconds)..."
sleep 10
echo ""

# Step 5: Verify health
echo "Step 5: Verifying application health..."
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:9002/api/health)

if [ "$HTTP_CODE" = "200" ]; then
    echo "   ✓ Health check passed (HTTP $HTTP_CODE)"
else
    echo "   ⚠️  Health check failed (HTTP $HTTP_CODE)"
    echo "   Check logs: pm2 logs neuroflow"
    exit 1
fi
echo ""

# Step 6: Save PM2 configuration
echo "Step 6: Saving PM2 configuration..."
pm2 save
echo ""

# Step 7: Show recent logs
echo "Step 7: Recent application logs:"
pm2 logs neuroflow --lines 20 --nostream
echo ""

echo "==================================="
echo "Recovery complete!"
echo "==================================="
echo ""
echo "Monitor the application with:"
echo "  pm2 logs neuroflow"
echo "  ./scripts/monitor-504-errors.sh"
