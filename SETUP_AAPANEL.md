# Panduan Setup ServeratechCloud di aaPanel

Panduan lengkap untuk menginstal dan mengkonfigurasi ServeratechCloud website (Next.js) dan WHMCS menggunakan aaPanel.

## Prasyarat

- Server dengan aaPanel terinstall
- Domain `serveratech.biz.id` sudah diarahkan ke server IP
- Akses root/ke server

## 1. Setup Domain di aaPanel

### 1.1 Tambah Domain

1. Login ke aaPanel (biasanya `http://SERVER_IP:8888`)
2. Buka **Website** > **Add Site**
3. Isi form:
   - **Domain**: `serveratech.biz.id`
   - **Description**: `ServeratechCloud Main Website`
   - **Root Directory**: `/www/wwwroot/serveratech.biz.id`
   - **PHP Version**: `Pure Static` (untuk Next.js)
4. Klik **Submit**

### 1.2 Tambah Subdomain WHMCS

1. Kembali ke **Website** > **Add Site**
2. Isi form:
   - **Domain**: `client.serveratech.biz.id`
   - **Description**: `WHMCS Client Area`
   - **Root Directory**: `/www/wwwroot/client.serveratech.biz.id`
   - **PHP Version**: `PHP-81` (atau versi terbaru)
3. Klik **Submit**

### 1.3 Tambah Subdomain Lainnya (Opsional)

Ulangi langkah di atas untuk:
- `whm.serveratech.biz.id` (WHM Admin)
- `cp.serveratech.biz.id` (cPanel/WHM)

## 2. Install Node.js untuk Next.js

### 2.1 Install Node.js Management Plugin

1. Buka **App Store** di aaPanel
2. Cari "Node.js version manager"
3. Install plugin tersebut
4. Setelah terinstall, buka **Node.js version manager**

### 2.2 Install Node.js

1. Di Node.js version manager:
   - Pilih **Node.js v18** atau **v20** (latest LTS)
   - Klik **Install**
   - Tunggu hingga selesai

### 2.3 Install PM2

1. Buka **Terminal** di aaPanel
2. Jalankan perintah:
```bash
npm install -g pm2
```

## 3. Setup Next.js Website

### 3.1 Upload Website Files

1. Buka **File Manager** di aaPanel
2. Navigasi ke `/www/wwwroot/serveratech.biz.id`
3. Upload semua file website (hasil dari development)
4. Extract jika dalam format zip
5. Pastikan permission benar (755 untuk folder, 644 untuk file)

### 3.2 Install Dependencies

1. Buka **Terminal** di aaPanel
2. Navigasi ke website directory:
```bash
cd /www/wwwroot/serveratech.biz.id
```
3. Install dependencies:
```bash
npm install --production
```

### 3.3 Build Website

1. Di terminal yang sama:
```bash
npm run build
```

### 3.4 Konfigurasi Environment

1. Buat file `.env.local`:
```bash
nano /www/wwwroot/serveratech.biz.id/.env.local
```

2. Tambahkan konfigurasi:
```env
NEXT_PUBLIC_WHMCS_BASE_URL=https://client.serveratech.biz.id
NODE_ENV=production
```

### 3.5 Start dengan PM2

1. Buat PM2 config file:
```bash
nano /www/wwwroot/serveratech.biz.id/ecosystem.config.js
```

2. Isi dengan:
```javascript
module.exports = {
  apps: [{
    name: 'serveratech-website',
    script: 'npm',
    args: 'start',
    cwd: '/www/wwwroot/serveratech.biz.id',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      NODE_ENV: 'production'
    }
  }]
};
```

3. Start aplikasi:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

## 4. Setup WHMCS

### 4.1 Download WHMCS

1. Login ke WHMCS client area
2. Download WHMCS latest version
3. Upload ke `/www/wwwroot/client.serveratech.biz.id`

### 4.2 Extract dan Setup Permission

1. Di File Manager:
   - Extract WHMCS zip file
   - Set permission:
     - Folder: 755
     - File: 644
     - `configuration.php.new`: 666 (sebelum install)

### 4.3 Create Database

1. Buka **Database** di aaPanel
2. Klik **Create Database**
3. Isi:
   - **Database name**: `whmcs_db`
   - **Username**: `whmcs_user`
   - **Password**: generate strong password
4. Catat credential yang dibuat

### 4.4 Install WHMCS

1. Akses `https://client.serveratech.biz.id/install` via browser
2. Follow installation wizard:
   - License agreement
   - System requirements check
   - Database configuration (gunakan credential dari step 4.3)
   - Admin account setup
   - Configure settings

### 4.5 Post-Install Security

1. Rename installation file:
```bash
mv /www/wwwroot/client.serveratech.biz.id/install /www/wwwroot/client.serveratech.biz.id/install_bak
```

2. Set permission `configuration.php` ke 644:
```bash
chmod 644 /www/wwwroot/client.serveratech.biz.id/configuration.php
```

## 5. Konfigurasi Nginx di aaPanel

### 5.1 Konfigurasi Next.js Site

1. Buka **Website** > **List**
2. Klik **Settings** pada `serveratech.biz.id`
3. Buka tab **Config file**
4. Ganti konfigurasi dengan:

```nginx
server {
    listen 80;
    server_name serveratech.biz.id;
    root /www/wwwroot/serveratech.biz.id;
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "no-referrer-when-downgrade" always;
    add_header Content-Security-Policy "default-src 'self' http: https: data: blob: 'unsafe-inline'" always;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 86400;
    }
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_proxied expired no-cache no-store private must-revalidate auth;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss;
}
```

### 5.2 Konfigurasi WHMCS Site

1. Buka **Settings** pada `client.serveratech.biz.id`
2. Buka tab **Config file**
3. Pastikan konfigurasi PHP sudah benar:

```nginx
server {
    listen 80;
    server_name client.serveratech.biz.id;
    root /www/wwwroot/client.serveratech.biz.id;
    index index.php index.html;
    
    # PHP processing
    location ~ \.php$ {
        fastcgi_pass unix:/tmp/php-cgi-81.sock;
        fastcgi_index index.php;
        include fastcgi.conf;
    }
    
    # Security
    location ~ /\. {
        deny all;
    }
    
    # WHMCS specific rules
    location ~ ^/(attachments|downloads|templates)/ {
        deny all;
    }
}
```

## 6. Setup SSL dengan Let's Encrypt

### 6.1 Install SSL untuk Main Site

1. Buka **Website** > **List**
2. Klik **SSL** pada `serveratech.biz.id`
3. Pilih **Let's Encrypt**
4. Centang:
   - `serveratech.biz.id`
   - `www.serveratech.biz.id`
5. Klik **Apply**

### 6.2 Install SSL untuk WHMCS

1. Ulangi langkah di atas untuk `client.serveratech.biz.id`
2. Centang:
   - `client.serveratech.biz.id`
3. Klik **Apply**

### 6.3 Force HTTPS

1. Di **Settings** setiap site
2. Buka tab **HTTPS**
3. Enable **Force HTTPS**
4. Enable **HSTS**

## 7. Konfigurasi Firewall

### 7.1 Setup Basic Firewall

1. Buka **Security** > **Firewall**
2. Atur rules:
   - Port 22 (SSH) - Allow
   - Port 80 (HTTP) - Allow  
   - Port 443 (HTTPS) - Allow
   - Port 8888 (aaPanel) - Allow (dari IP Anda saja)

### 7.2 Install Fail2ban

1. Buka **App Store**
2. Cari dan install **Fail2ban**
3. Konfigurasi basic protection untuk SSH dan web

## 8. Backup Configuration

### 8.1 Setup Website Backup

1. Buka **Cron** di aaPanel
2. Tambah cron job untuk backup website:
```bash
0 2 * * * tar -czf /backup/serveratech-$(date +\%Y\%m\%d).tar.gz /www/wwwroot/serveratech.biz.id
```

### 8.2 Setup Database Backup

1. Tambah cron job untuk backup database WHMCS:
```bash
0 3 * * * mysqldump -u whmcs_user -p'PASSWORD' whmcs_db > /backup/whmcs-$(date +\%Y\%m\%d).sql
```

### 8.3 Auto Cleanup

1. Tambah cron job untuk cleanup backup lama:
```bash
0 4 * * * find /backup -name "*.tar.gz" -mtime +7 -delete && find /backup -name "*.sql" -mtime +7 -delete
```

## 9. Monitoring dan Maintenance

### 9.1 Monitor PM2 Process

1. Buat script monitoring:
```bash
nano /www/wwwroot/serveratech.biz.id/monitor.sh
```

2. Isi dengan:
```bash
#!/bin/bash
if ! pm2 list | grep -q "serveratech-website.*online"; then
    pm2 restart serveratech-website
    echo "$(date): Restarted serveratech-website" >> /var/log/serveratech-monitor.log
fi
```

3. Tambah ke cron:
```bash
*/5 * * * * /www/wwwroot/serveratech.biz.id/monitor.sh
```

### 9.2 Log Rotation

1. Buka **Cron**
2. Tambah log rotation:
```bash
0 0 * * * pm2 logs serveratech-website --lines 1000 > /dev/null 2>&1
```

## 10. Final Configuration

### 10.1 Update WHMCS Product IDs

1. Edit file `/www/wwwroot/serveratech.biz.id/src/lib/site.ts`
2. Update product IDs sesuai WHMCS:
```typescript
productIds: {
  hostingShared: "1",
  hostingBusiness: "2", 
  vpsStarter: "3",
  vpsStandard: "4",
  vpsPremium: "5"
}
```

### 10.2 Restart Services

1. Restart Nginx:
```bash
systemctl restart nginx
```

2. Restart PM2:
```bash
pm2 restart all
```

## 11. Testing

### 11.1 Test Website

1. Akses `https://serveratech.biz.id`
2. Test semua pages dan functionality
3. Test dark/light mode toggle
4. Test WHMCS links

### 11.2 Test WHMCS

1. Akses `https://client.serveratech.biz.id`
2. Test login dan registration
3. Test cart functionality
4. Test support ticket system

## 12. Troubleshooting

### 12.1 Common Issues

**Next.js tidak bisa diakses:**
```bash
pm2 logs serveratech-website
pm2 restart serveratech-website
```

**WHMCS blank page:**
- Check PHP error log di aaPanel
- Verify database connection
- Check file permissions

**SSL Certificate issues:**
- Check DNS propagation
- Verify domain points to correct IP
- Renew certificate manually jika needed

### 12.2 Log Locations

- **Nginx logs**: `/www/server/nginx/logs/`
- **PHP logs**: `/www/server/php/81/var/log/php-fpm.log`
- **PM2 logs**: `pm2 logs serveratech-website`
- **WHMCS logs**: Di WHMCS admin > Utilities > Logs

## 13. Security Recommendations

### 13.1 Basic Security

1. Change default aaPanel port (8888)
2. Enable two-factor authentication di aaPanel
3. Use strong passwords
4. Regular updates

### 13.2 WHMCS Security

1. Install WHMCS security addons
2. Enable reCAPTCHA
3. Configure IP whitelist untuk admin
4. Regular security updates

### 13.3 Server Security

1. Regular system updates
2. Monitor suspicious activities
3. Backup encryption
4. Access control management

## 14. Performance Optimization

### 14.1 Next.js Optimization

1. Enable caching di Nginx
2. Use CDN untuk static assets
3. Optimize images
4. Monitor performance metrics

### 14.2 WHMCS Optimization

1. Enable WHMCS caching
2. Optimize MySQL
3. Use Redis untuk sessions (opsional)
4. Regular database maintenance

---

## Contact Support

Jika mengalami masalah:
- **Website issues**: Check logs dan konfigurasi
- **WHMCS issues**: Contact WHMCS support
- **Server issues**: Contact hosting provider
- **aaPanel issues**: Check aaPanel documentation

Setup ini akan memberikan foundation yang solid untuk ServeratechCloud hosting business dengan integrasi yang seamless antara website Next.js dan WHMCS.
