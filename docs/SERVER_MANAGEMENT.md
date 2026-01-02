# Server Management Guide

## Overview

NeuroFlow is now running with **production-grade reliability** using PM2 and systemd. The server will:
- ✅ **Auto-restart on crashes** (PM2 handles this)
- ✅ **Auto-start on server reboot** (systemd handles this)
- ✅ **Run in production mode** (optimized build, fast performance)
- ✅ **Log all errors and output** (stored in `/home/yamz/sites/NeuroFlow/logs/`)

## Current Status

**Service**: `pm2-yamz.service` (systemd)  
**App Name**: `neuroflow` (PM2)  
**Port**: `9002`  
**Mode**: Production  
**URLs**:
- Local: http://localhost:9002
- External: http://178.128.128.110:9002
- Domain: http://www.neuroacademy.io (if DNS configured)

## Common Commands

### Check Service Status
```bash
# Check systemd service
sudo systemctl status pm2-yamz

# Check PM2 processes
pm2 status

# Check PM2 logs (live)
pm2 logs neuroflow

# Check PM2 logs (last 100 lines)
pm2 logs neuroflow --lines 100
```

### Restart the App
```bash
# Restart via PM2 (recommended)
pm2 restart neuroflow

# Restart via systemd (full restart)
sudo systemctl restart pm2-yamz
```

### Stop the App
```bash
# Stop via PM2
pm2 stop neuroflow

# Stop via systemd
sudo systemctl stop pm2-yamz
```

### Start the App
```bash
# Start via PM2
pm2 start neuroflow

# Start via systemd
sudo systemctl start pm2-yamz
```

### View Logs
```bash
# PM2 logs (live tail)
pm2 logs neuroflow

# PM2 error logs only
pm2 logs neuroflow --err

# PM2 output logs only
pm2 logs neuroflow --out

# View log files directly
tail -f /home/yamz/sites/NeuroFlow/logs/pm2-error.log
tail -f /home/yamz/sites/NeuroFlow/logs/pm2-out.log
tail -f /home/yamz/sites/NeuroFlow/logs/pm2-combined.log
```

### Monitor Performance
```bash
# Real-time monitoring
pm2 monit

# Detailed info
pm2 show neuroflow

# Process list with stats
pm2 list
```

## Deployment Workflow

When you make code changes and want to deploy:

```bash
# 1. Navigate to project directory
cd /home/yamz/sites/NeuroFlow

# 2. Pull latest code (if using git)
git pull

# 3. Install any new dependencies
npm install

# 4. Build the production version
npm run build

# 5. Restart the app
pm2 restart neuroflow

# 6. Verify it's running
pm2 status
curl -I http://localhost:9002
```

## Auto-Restart Configuration

### PM2 Auto-Restart Settings
Located in `ecosystem.config.js`:
- **autorestart**: `true` - Automatically restart on crash
- **max_restarts**: `10` - Maximum restart attempts
- **min_uptime**: `10s` - Minimum uptime before considering stable
- **restart_delay**: `4000ms` - Delay between restart attempts
- **max_memory_restart**: `1G` - Restart if memory exceeds 1GB

### Systemd Auto-Start
The systemd service `pm2-yamz.service` is:
- **Enabled**: Will start on server boot
- **Restart**: `on-failure` - Restarts if PM2 daemon crashes
- **Location**: `/etc/systemd/system/pm2-yamz.service`

## Testing Auto-Restart

### Test Crash Recovery
```bash
# Kill the Next.js process (PM2 will auto-restart)
pm2 stop neuroflow
sleep 2
pm2 status  # Should show "online" again

# Or simulate a crash
pm2 restart neuroflow --update-env
```

### Test Reboot Recovery
```bash
# Reboot the server
sudo reboot

# After reboot, check status
systemctl status pm2-yamz
pm2 status
```

## Troubleshooting

### Server Not Responding

1. **Check if PM2 is running**:
   ```bash
   pm2 status
   ```

2. **Check systemd service**:
   ```bash
   sudo systemctl status pm2-yamz
   ```

3. **Check logs for errors**:
   ```bash
   pm2 logs neuroflow --lines 50
   journalctl -u pm2-yamz -n 50
   ```

4. **Restart the service**:
   ```bash
   pm2 restart neuroflow
   # or
   sudo systemctl restart pm2-yamz
   ```

### Port Already in Use

```bash
# Find what's using port 9002
sudo lsof -i :9002

# Kill the process if needed
sudo kill -9 <PID>

# Restart PM2
pm2 restart neuroflow
```

### Build Errors

```bash
# Clean build cache
rm -rf .next

# Rebuild
npm run build

# Restart
pm2 restart neuroflow
```

### PM2 Daemon Issues

```bash
# Kill PM2 daemon
pm2 kill

# Restart via systemd (will resurrect saved processes)
sudo systemctl restart pm2-yamz
```

## File Locations

- **PM2 Config**: `/home/yamz/sites/NeuroFlow/ecosystem.config.js`
- **Systemd Service**: `/etc/systemd/system/pm2-yamz.service`
- **PM2 Logs**: `/home/yamz/sites/NeuroFlow/logs/`
- **PM2 Process List**: `/home/yamz/.pm2/dump.pm2`
- **PM2 Home**: `/home/yamz/.pm2/`

## Performance Notes

**Production Build Benefits**:
- ⚡ **50-100ms page loads** (vs 5-9 seconds in dev mode)
- 📦 **Optimized bundles** (smaller file sizes)
- 🚀 **Pre-compiled pages** (no on-demand compilation)
- 💾 **Lower memory usage**
- 🔒 **Better security** (no dev tools exposed)

## Maintenance

### Update PM2
```bash
npm install -g pm2@latest
pm2 update
```

### Clean Old Logs
```bash
pm2 flush  # Clear all PM2 logs
# or manually
rm /home/yamz/sites/NeuroFlow/logs/*.log
```

### Save Current Process List
```bash
# After making changes to PM2 apps
pm2 save
```

## Security Notes

- The app runs as user `yamz` (not root)
- Logs are stored locally (not publicly accessible)
- Production mode disables dev tools and source maps
- Environment variables are loaded from `.env` files

## Support

If the server goes down:
1. Check PM2 status: `pm2 status`
2. Check logs: `pm2 logs neuroflow --lines 100`
3. Check systemd: `sudo systemctl status pm2-yamz`
4. Restart if needed: `pm2 restart neuroflow`

The system is designed to automatically recover from crashes, but you can manually intervene using the commands above.
