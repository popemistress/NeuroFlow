# NeuroFlow Quick Reference

## 🚀 Server Status

**Your website is now running at:**
- 🌐 **http://www.neuroacademy.io**
- 🔗 **http://178.128.128.110:9002**
- 💻 **http://localhost:9002**

## ✅ What's Protected

✅ **Auto-restart on crash** - PM2 monitors and restarts if the app crashes  
✅ **Auto-start on reboot** - Systemd starts PM2 when server boots  
✅ **Production mode** - Fast, optimized, stable  
✅ **Logging enabled** - All errors tracked in `/home/yamz/sites/NeuroFlow/logs/`

## 🔧 Most Common Commands

### Check if running
```bash
pm2 status
```

### View logs (live)
```bash
pm2 logs neuroflow
```

### Restart after code changes
```bash
cd /home/yamz/sites/NeuroFlow
npm run build
pm2 restart neuroflow
```

### Stop the server
```bash
pm2 stop neuroflow
```

### Start the server
```bash
pm2 start neuroflow
```

## 🆘 Emergency Recovery

If the website is down:

```bash
# 1. Check status
pm2 status

# 2. Check logs for errors
pm2 logs neuroflow --lines 50

# 3. Restart
pm2 restart neuroflow

# 4. If PM2 is dead, restart systemd
sudo systemctl restart pm2-yamz
```

## 📊 Monitor Performance

```bash
# Real-time monitoring
pm2 monit

# Detailed stats
pm2 show neuroflow
```

## 📝 Full Documentation

See `SERVER_MANAGEMENT.md` for complete documentation.
