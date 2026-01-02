#!/bin/bash

# 504 Error Monitoring Script
# Run this script to check for 504 errors and application health

echo "==================================="
echo "NeuroFlow 504 Error Monitor"
echo "==================================="
echo ""

# Check PM2 status
echo "1. PM2 Service Status:"
pm2 status | grep neuroflow
echo ""

# Check for recent 504 errors in nginx logs
echo "2. Recent 504 Errors (last 100 lines):"
if sudo tail -n 100 /var/log/nginx/neuroacademy-ssl-error.log 2>/dev/null | grep -i "504\|timeout" | tail -n 5; then
    echo "   ⚠️  Found recent 504/timeout errors"
else
    echo "   ✓ No recent 504 errors found"
fi
echo ""

# Check PM2 logs for errors
echo "3. Recent Application Errors (last 50 lines):"
if pm2 logs neuroflow --lines 50 --nostream 2>/dev/null | grep -i "error\|timeout" | tail -n 5; then
    echo "   ⚠️  Found recent application errors"
else
    echo "   ✓ No recent application errors"
fi
echo ""

# Check memory usage
echo "4. Memory Usage:"
pm2 status | grep neuroflow | awk '{print "   Memory: " $11}'
echo ""

# Check health endpoint
echo "5. Health Check:"
HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:9002/api/health)
if [ "$HTTP_CODE" = "200" ]; then
    echo "   ✓ Health check passed (HTTP $HTTP_CODE)"
else
    echo "   ⚠️  Health check failed (HTTP $HTTP_CODE)"
fi
echo ""

# Check uptime
echo "6. Application Uptime:"
pm2 status | grep neuroflow | awk '{print "   Uptime: " $7 " (Restarts: " $8 ")"}'
echo ""

# Check nginx configuration
echo "7. Nginx Configuration:"
if sudo nginx -t 2>&1 | grep -q "successful"; then
    echo "   ✓ Nginx configuration is valid"
else
    echo "   ⚠️  Nginx configuration has issues"
fi
echo ""

echo "==================================="
echo "Monitoring complete!"
echo "==================================="
