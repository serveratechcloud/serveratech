# ServeratechCloud Website

Production-ready Next.js website for ServeratechCloud hosting and VPS infrastructure business. Built with Next.js App Router, Tailwind CSS, and seamless WHMCS integration.

## Architecture Overview

- **Domain**: `serveratech.biz.id`
- **Main website**: Next.js App Router (this repo)
- **Client area/billing**: WHMCS (separate installation)
- **Infrastructure**: Proxmox VE cluster
- **Control panels**: WHM/cPanel for shared hosting

## Recommended Subdomains

With a single domain, use these subdomains for clear separation:

```
serveratech.biz.id          → Main marketing website (Next.js)
client.serveratech.biz.id   → WHMCS client area/billing/support
whm.serveratech.biz.id      → WHM admin (internal use)
cp.serveratech.biz.id       → cPanel/WHM for shared hosting customers
api.serveratech.biz.id      → Optional: future API endpoints
```

## DNS Configuration

Create these DNS records:

```
A     serveratech.biz.id          → YOUR_SERVER_IP
A     client.serveratech.biz.id   → YOUR_SERVER_IP
A     whm.serveratech.biz.id      → YOUR_SERVER_IP
A     cp.serveratech.biz.id       → YOUR_SERVER_IP
A     api.serveratech.biz.id      → YOUR_SERVER_IP
```

## Web Server Setup

### Option 1: Nginx (Recommended)

Install Nginx and configure virtual hosts:

```bash
# Install Nginx
sudo apt update && sudo apt install nginx

# Create site configs
sudo nano /etc/nginx/sites-available/serveratech.biz.id
sudo nano /etc/nginx/sites-available/client.serveratech.biz.id
```

**Main site config** (`/etc/nginx/sites-available/serveratech.biz.id`):

```nginx
server {
    listen 80;
    server_name serveratech.biz.id;
    root /var/www/serveratech;
    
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
    }
}
```

**WHMCS client area config** (`/etc/nginx/sites-available/client.serveratech.biz.id`):

```nginx
server {
    listen 80;
    server_name client.serveratech.biz.id;
    root /var/www/whmcs;
    index index.php index.html;
    
    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }
    
    location ~ \.php$ {
        include snippets/fastcgi-php.conf;
        fastcgi_pass unix:/var/run/php/php8.1-fpm.sock;
    }
}
```

Enable sites:

```bash
sudo ln -s /etc/nginx/sites-available/serveratech.biz.id /etc/nginx/sites-enabled/
sudo ln -s /etc/nginx/sites-available/client.serveratech.biz.id /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

### Option 2: Apache

If using Apache, configure VirtualHosts similarly with `mod_proxy` for Next.js and standard PHP handling for WHMCS.

## SSL/TLS Setup

Install Certbot and secure all subdomains:

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx

# Secure all subdomains
sudo certbot --nginx -d serveratech.biz.id -d client.serveratech.biz.id -d whm.serveratech.biz.id -d cp.serveratech.biz.id

# Set up auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

## Installation Steps

### 1. Server Preparation

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install required packages
sudo apt install -y nodejs npm nginx php8.1-fpm php8.1-mysql php8.1-curl php8.1-json php8.1-mbstring php8.1-xml php8.1-zip mysql-server

# Install PM2 for Node.js process management
sudo npm install -g pm2
```

### 2. Deploy Next.js Website

```bash
# Clone repository
cd /var/www
sudo git clone <your-repo-url> serveratech
sudo chown -R $USER:$USER /var/www/serveratech
cd serveratech

# Install dependencies
npm install

# Configure environment
cp .env.example .env.local
nano .env.local
```

**Environment variables** (`.env.local`):

```env
NEXT_PUBLIC_WHMCS_BASE_URL=https://client.serveratech.biz.id
# Add other environment variables as needed
```

Build and start:

```bash
# Build for production
npm run build

# Start with PM2
pm2 start npm --name "serveratech-website" -- start
pm2 save
pm2 startup
```

### 3. Install WHMCS

```bash
# Create directory
sudo mkdir -p /var/www/whmcs
cd /var/www/whmcs

# Download WHMCS (replace with your license download)
wget https://downloads.whmcs.com/whmcs/whmcs-latest.zip
unzip whmcs-latest.zip
sudo chown -R www-data:www-data /var/www/whmcs
```

Create MySQL database:

```bash
sudo mysql -u root -p
CREATE DATABASE whmcs;
CREATE USER 'whmcs'@'localhost' IDENTIFIED BY 'strong_password';
GRANT ALL PRIVILEGES ON whmcs.* TO 'whmcs'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

Complete WHMCS installation via browser at `http://client.serveratech.biz.id/install`

### 4. Configure WHMCS Integration

Update `src/lib/site.ts` with your WHMCS configuration:

```typescript
export const siteConfig = {
  // ... existing config
  whmcs: {
    baseUrl: process.env.NEXT_PUBLIC_WHMCS_BASE_URL || 'https://client.serveratech.biz.id',
    // Update product IDs with your actual WHMCS products
    productIds: {
      hostingStarter: 1,
      hostingPro: 2,
      vpsBasic: 3,
      vpsStandard: 4,
      vpsPremium: 5,
    }
  }
}
```

## WHMCS Product Configuration

In WHMCS admin panel:

1. **Shared Hosting Products**:
   - Starter Hosting (ID: 1)
   - Pro Hosting (ID: 2)

2. **VPS Products**:
   - Basic VPS (ID: 3) - 2 CPU, 4GB RAM, 40GB NVMe
   - Standard VPS (ID: 4) - 4 CPU, 8GB RAM, 80GB NVMe  
   - Premium VPS (ID: 5) - 6 CPU, 16GB RAM, 160GB NVMe

3. **Configure**:
   - Set up pricing in IDR
   - Configure automatic provisioning if using Proxmox modules
   - Set up welcome emails

## Proxmox Integration

### Proxmox WHMCS Module Setup

1. Install Proxmox VE cluster
2. Install WHMCS Proxmox addon module
3. Configure in WHMCS:
   - Setup > Products/Services > Servers
   - Add Proxmox server details
   - Test connection

### Network Configuration

- Configure VM network bridges
- Set up IP address pools for VPS instances
- Configure firewall rules

## Monitoring and Maintenance

### System Monitoring

```bash
# Monitor PM2 processes
pm2 monit

# Check logs
pm2 logs serveratech-website

# Monitor system resources
htop
df -h
```

### Backup Strategy

1. **Website backups**:
   ```bash
   # Create backup script
   nano /home/user/backup-website.sh
   ```
   ```bash
   #!/bin/bash
   DATE=$(date +%Y%m%d)
   tar -czf /backup/serveratech-$DATE.tar.gz /var/www/serveratech
   ```

2. **WHMCS backups**: Configure in WHMCS admin
3. **Database backups**: Set up MySQL automated backups
4. **Proxmox backups**: Configure storage and backup schedules

### Security Hardening

```bash
# Configure firewall
sudo ufw enable
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'

# Fail2ban for SSH
sudo apt install fail2ban
sudo systemctl enable fail2ban

# Regular updates
sudo apt update && sudo apt upgrade -y
```

## Performance Optimization

### Next.js Optimization

- Enable ISR for static content
- Optimize images with next/image
- Implement caching strategies
- Use CDN for static assets

### WHMCS Optimization

- Enable WHMCS caching
- Optimize MySQL performance
- Use Redis for session storage if needed

## Troubleshooting

### Common Issues

1. **Next.js not starting**:
   ```bash
   pm2 logs serveratech-website
   # Check port conflicts
   sudo netstat -tlnp | grep :3000
   ```

2. **WHMCS blank page**:
   - Check PHP error logs: `/var/log/php8.1-fpm.log`
   - Verify file permissions
   - Check database connection

3. **SSL certificate issues**:
   ```bash
   sudo certbot certificates
   sudo nginx -t
   ```

### Log Locations

- **Nginx**: `/var/log/nginx/`
- **PHP**: `/var/log/php8.1-fpm.log`
- **MySQL**: `/var/log/mysql/`
- **Next.js**: `pm2 logs serveratech-website`
- **WHMCS**: Check WHMCS admin > Utilities > Logs

## Development Workflow

### Local Development

```bash
# Clone and setup locally
git clone <repo-url>
cd bisnisku
npm install
npm run dev

# Configure local WHMCS URL for testing
echo "NEXT_PUBLIC_WHMCS_BASE_URL=http://localhost:8080" > .env.local
```

### Deployment Pipeline

1. **Staging**: Deploy to staging subdomain first
2. **Testing**: Test all WHMCS integrations
3. **Production**: Deploy to main domain
4. **Monitoring**: Check all services post-deployment

## Support

For issues related to:
- **Website**: Check this repository's issues
- **WHMCS**: Contact WHMCS support
- **Proxmox**: Refer to Proxmox documentation
- **Server infrastructure**: Your hosting provider

## License

This website code is proprietary to ServeratechCloud. WHMCS and Proxmox have their respective licenses.
