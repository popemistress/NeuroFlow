# 504 Gateway Timeout Error - Fixes Applied

## Date: December 31, 2025

## Root Causes Identified

### 1. **Next.js Build Errors (Critical)**
- **Issue**: Repeated `InvariantError: Expected clientReferenceManifest to be defined` errors
- **Impact**: Corrupted build causing requests to fail or hang
- **Fix**: Removed `.next` directory and performed clean rebuild

### 2. **Insufficient Timeout Configurations**
- **Nginx**: Only 60-second timeouts
- **PM2**: 3-second listen timeout, 5-second kill timeout
- **Puppeteer**: 30-second timeout for Matterport screenshots
- **Fix**: Increased all timeouts significantly

### 3. **Memory Constraints**
- **Issue**: PM2 configured with only 600MB max old space size
- **Impact**: Performance degradation under load
- **Fix**: Increased to 1200MB

## Changes Applied

### 1. Nginx Configuration (`nginx-neuroacademy.conf`)
```nginx
# Timeouts increased from 60s to 300s (5 minutes)
proxy_connect_timeout 300s;
proxy_send_timeout 300s;
proxy_read_timeout 300s;

# Added buffer settings
proxy_buffering on;
proxy_buffer_size 4k;
proxy_buffers 8 4k;
proxy_busy_buffers_size 8k;
```

### 2. PM2 Configuration (`ecosystem.config.js`)
```javascript
// Memory limits increased
max_memory_restart: '1500M',  // was 800M
node_args: '--max-old-space-size=1200',  // was 600

// Timeouts increased
kill_timeout: 30000,  // was 5000 (30s instead of 5s)
listen_timeout: 10000,  // was 3000 (10s instead of 3s)

// Environment variables updated
NODE_OPTIONS: '--max-old-space-size=1200',
NEXT_TELEMETRY_DISABLED: '1'
```

### 3. API Route Timeouts

#### Matterport Screenshot Route (`src/app/api/generate-matterport-screenshot/route.ts`)
```typescript
export const maxDuration = 300; // 5 minutes
export const dynamic = 'force-dynamic';

// Puppeteer timeout increased from 30s to 120s
await page.goto(matterportUrl, {
  waitUntil: 'networkidle2',
  timeout: 120000,
});
```

#### Image Generation Route (`src/app/api/generate-image/route.ts`)
```typescript
export const maxDuration = 300; // 5 minutes for AI image generation
export const dynamic = 'force-dynamic';
```

### 4. Application Rebuild
- Removed corrupted `.next` build directory
- Performed clean production build
- Restarted PM2 service with updated environment variables

## Verification Steps

1. **Check PM2 Status**:
   ```bash
   pm2 status
   pm2 logs neuroflow --lines 50
   ```

2. **Monitor Nginx Logs**:
   ```bash
   sudo tail -f /var/log/nginx/neuroacademy-ssl-error.log
   sudo tail -f /var/log/nginx/neuroacademy-ssl-access.log
   ```

3. **Test Long-Running Operations**:
   - Matterport screenshot generation
   - AI image generation
   - Heavy page loads

## Prevention Measures

### Automatic Monitoring
Consider implementing:

1. **Health Check Endpoint**: Already exists at `/api/health`
2. **PM2 Monitoring**: Already configured with auto-restart
3. **Log Rotation**: Ensure nginx and PM2 logs are rotated

### Recommended Additions

1. **Application Performance Monitoring (APM)**:
   ```bash
   npm install @sentry/nextjs
   # or
   npm install newrelic
   ```

2. **Uptime Monitoring**:
   - Use services like UptimeRobot, Pingdom, or StatusCake
   - Monitor `/api/health` endpoint every 5 minutes

3. **Alert System**:
   - Set up alerts for:
     - 504 errors in nginx logs
     - PM2 restarts
     - Memory usage > 80%
     - Response times > 10 seconds

### Regular Maintenance

1. **Weekly Tasks**:
   ```bash
   # Check PM2 logs for errors
   pm2 logs neuroflow --lines 1000 | grep -i error
   
   # Check nginx error logs
   sudo tail -n 1000 /var/log/nginx/neuroacademy-ssl-error.log
   
   # Monitor memory usage
   pm2 status
   ```

2. **Monthly Tasks**:
   ```bash
   # Clean rebuild if experiencing issues
   rm -rf .next
   npm run build
   pm2 restart neuroflow --update-env
   ```

3. **After Deployments**:
   ```bash
   # Always rebuild and restart
   npm run build
   pm2 restart neuroflow --update-env
   
   # Verify no errors in first 2 minutes
   pm2 logs neuroflow --lines 100
   ```

## Nginx Reload Command

To reload nginx after configuration changes:
```bash
sudo nginx -t  # Test configuration
sudo systemctl reload nginx  # Reload if test passes
```

## Emergency Recovery

If 504 errors return:

1. **Quick Fix**:
   ```bash
   pm2 restart neuroflow
   ```

2. **Full Recovery**:
   ```bash
   cd /home/yamz/sites/NeuroFlow
   rm -rf .next
   npm run build
   pm2 restart neuroflow --update-env
   ```

3. **Check for Issues**:
   ```bash
   pm2 logs neuroflow --lines 200
   sudo tail -n 200 /var/log/nginx/neuroacademy-ssl-error.log
   ```

## Summary

All timeout configurations have been increased to prevent 504 errors:
- ✅ Nginx: 60s → 300s
- ✅ PM2 kill timeout: 5s → 30s
- ✅ PM2 listen timeout: 3s → 10s
- ✅ Puppeteer: 30s → 120s
- ✅ Memory limits: 600MB → 1200MB
- ✅ Next.js build errors fixed
- ✅ API route timeouts configured
- ✅ Application rebuilt and restarted

The application should now handle long-running operations without timing out.
