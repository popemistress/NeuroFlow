# NeuroFlow Deployment Summary

## Project Overview
**Project:** NeuroFlow (NeuroAcademy)  
**Domain:** www.neuroacademy.io  
**Tech Stack:** Next.js 15.5.6, MongoDB, Node.js  
**Deployment Date:** December 16, 2025

---

## ✅ Completed Setup Tasks

### 1. **Database Configuration**
- **MongoDB Database:** Successfully initialized with all required collections
- **Database Name:** `neuroflow`
- **Connection String:** `mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin`
- **Collections Created:**
  - `users` - User accounts with authentication, membership, and credits
  - `palaces` - Virtual memory palaces
  - `palace_folders` - Folder organization for palaces
  - `game_scores` - Individual game scores
  - `gameSessions` - Game session tracking
  - `gameUserStats` - User statistics per game
  - `game_progress` - User progress tracking

**Indexes Created:**
- Unique indexes on `users.email` and `users.googleId`
- Compound indexes for optimized queries on palaces, games, and folders
- Performance indexes on frequently queried fields

**Initialization Script:** `init-mongodb.js` (can be re-run if needed)

---

### 2. **Application Build**
- **Status:** ✅ Production build completed successfully
- **Build Output:** 79 static pages generated
- **Build Size:** ~167 kB first load JS
- **Build Location:** `.next/` directory
- **Build Command:** `npm run build`

---

### 3. **PM2 Process Manager**
- **Status:** ✅ Running and configured
- **Process Name:** `neuroflow`
- **Port:** 9002
- **Mode:** Fork mode
- **Auto-restart:** Enabled
- **Memory Limit:** 800MB with auto-restart
- **Startup Script:** Configured to auto-start on system boot
- **Configuration File:** `ecosystem.config.js`

**PM2 Commands:**
```bash
pm2 status                    # Check status
pm2 logs neuroflow           # View logs
pm2 restart neuroflow        # Restart application
pm2 stop neuroflow           # Stop application
pm2 save                     # Save current process list
```

**Log Files:**
- Error log: `/home/yamz/sites/NeuroFlow/logs/pm2-error.log`
- Output log: `/home/yamz/sites/NeuroFlow/logs/pm2-out.log`
- Combined log: `/home/yamz/sites/NeuroFlow/logs/pm2-combined.log`

---

### 4. **Nginx Reverse Proxy**
- **Status:** ✅ Configured and running
- **Configuration File:** `/home/yamz/sites/NeuroFlow/nginx-neuroacademy.conf`
- **Symlink:** `/etc/nginx/sites-enabled/neuroacademy`
- **Proxy Target:** http://localhost:9002
- **Features:**
  - HTTP to HTTPS redirect
  - WebSocket support
  - Security headers
  - Request timeouts configured
  - Access and error logging

**Nginx Commands:**
```bash
sudo nginx -t                # Test configuration
sudo systemctl reload nginx  # Reload configuration
sudo systemctl status nginx  # Check status
```

---

### 5. **SSL/TLS Certificate (Let's Encrypt)**
- **Status:** ✅ Successfully installed and configured
- **Certificate Authority:** Let's Encrypt
- **Domains:** www.neuroacademy.io, neuroacademy.io
- **Certificate Type:** ECDSA
- **Expiry Date:** March 16, 2026 (89 days remaining)
- **Auto-renewal:** Configured via certbot systemd timer
- **Certificate Path:** `/etc/letsencrypt/live/www.neuroacademy.io/fullchain.pem`
- **Private Key Path:** `/etc/letsencrypt/live/www.neuroacademy.io/privkey.pem`

**SSL Features:**
- TLS 1.2 and TLS 1.3 support
- Strong cipher suites
- HSTS enabled
- Automatic HTTP to HTTPS redirect

**Certbot Commands:**
```bash
sudo certbot certificates           # View certificates
sudo certbot renew --dry-run        # Test renewal
sudo certbot renew                  # Manual renewal (auto-renews via cron)
```

---

## 🔧 Environment Configuration

### Environment Variables (`.env.local`)
```
MONGODB_URI=mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin
NEXTAUTH_URL=http://www.neuroacademy.io
NEXTAUTH_SECRET=Y/5k2gSy+OHe5haFu3bGd9a/RG3m5FGn7RW6vqtRZJ8=
GOOGLE_CLIENT_ID=631940320855-jbjafineev47a9le5di48ilggo1l5j6s.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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
PAYPAL_MODE=sandbox
PAYPAL_CLIENT_ID=Ad7Hl4pYDRIpuHwcIkUYI68HVcMIt05kLw3HrKP_ha0uEsfmPofK0LkksUXqolhHwYdH6jAfmmnESYi1
PAYPAL_CLIENT_SECRET=EKYkOrwEQ_JZn_AiC9RCRhyZ5Ka4eRzUVN33_-YwHgAuUdGmmWb9fdjFyWFhHfvBynblZTVTZ0KWvh2g
NEXT_PUBLIC_PAYPAL_CLIENT_ID=Ad7Hl4pYDRIpuHwcIkUYI68HVcMIt05kLw3HrKP_ha0uEsfmPofK0LkksUXqolhHwYdH6jAfmmnESYi1
RECRAFT_API_KEY=c3WeNz3nnTX8PfmF5JhDNNiTEUCOOeOfwl1OqumTWUPcu00zTZkYiGDzyH6Tn3za
ADMIN_SETUP_KEY=59691975
```

---

## 🌐 Access Information

### Public URLs
- **Primary Domain:** https://www.neuroacademy.io
- **Alternate Domain:** https://neuroacademy.io
- **Application Port:** 9002 (internal only, proxied via nginx)

### Admin Access
- **Admin Setup Key:** 59691975
- **Admin Panel:** https://www.neuroacademy.io/admin

---

## 📊 System Services Status

All services are running and configured for auto-start on system boot:

1. **MongoDB** - Port 27017 (Docker container)
2. **Next.js Application** - Port 9002 (PM2 managed)
3. **Nginx** - Ports 80/443 (systemd managed)
4. **PM2** - Process manager (systemd managed)

---

## 🔄 Maintenance Commands

### Rebuild and Restart Application
```bash
cd /home/yamz/sites/NeuroFlow
npm run build
pm2 restart neuroflow
```

### View Application Logs
```bash
pm2 logs neuroflow --lines 100
# OR
tail -f /home/yamz/sites/NeuroFlow/logs/pm2-out.log
```

### Check Service Status
```bash
pm2 status                          # PM2 processes
sudo systemctl status nginx         # Nginx
sudo systemctl status pm2-yamz      # PM2 startup service
docker ps                           # Docker containers (MongoDB)
```

### Database Backup
```bash
# Backup MongoDB database
mongodump --uri="mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin" --out=/home/yamz/backups/mongodb-$(date +%Y%m%d)
```

### SSL Certificate Renewal
```bash
# Automatic renewal is configured, but to manually renew:
sudo certbot renew
sudo systemctl reload nginx
```

---

## 🚨 Troubleshooting

### Application Not Responding
```bash
pm2 restart neuroflow
pm2 logs neuroflow --err
```

### Database Connection Issues
```bash
# Check MongoDB container
docker ps | grep mongodb
docker logs mongodb

# Test connection
mongo "mongodb://dbuser:1P%4055W0rd@localhost:27017/neuroflow?authSource=admin"
```

### Nginx Issues
```bash
sudo nginx -t                    # Test configuration
sudo systemctl status nginx      # Check status
sudo tail -f /var/log/nginx/neuroacademy-error.log
```

### SSL Certificate Issues
```bash
sudo certbot certificates        # Check certificate status
sudo certbot renew --dry-run    # Test renewal process
```

---

## 📝 Important Files

- **Application:** `/home/yamz/sites/NeuroFlow/`
- **Nginx Config:** `/home/yamz/sites/NeuroFlow/nginx-neuroacademy.conf`
- **PM2 Config:** `/home/yamz/sites/NeuroFlow/ecosystem.config.js`
- **Database Init:** `/home/yamz/sites/NeuroFlow/init-mongodb.js`
- **Environment:** `/home/yamz/sites/NeuroFlow/.env.local`
- **SSL Certificates:** `/etc/letsencrypt/live/www.neuroacademy.io/`
- **Nginx Logs:** `/var/log/nginx/neuroacademy-*.log`
- **PM2 Logs:** `/home/yamz/sites/NeuroFlow/logs/pm2-*.log`

---

## ✨ Deployment Complete!

Your NeuroFlow application is now fully deployed and accessible at:
- **https://www.neuroacademy.io**
- **https://neuroacademy.io**

All services are configured for automatic startup and SSL certificates will auto-renew.
