mkdir sites
cd site
cd sites
sudo apt install git
git clone https://github.com/popemistress/notion.git
ls
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs build-essential
node -v
npm -v
cd /home/yamz/sites/notion
npm install        # or: npm ci   if you have package-lock.json committed
sudo apt-get update
sudo apt-get install -y nginx
sudo systemctl enable nginx
sudo systemctl start nginx
sudo nano /etc/nginx/sites-available/notion.selfmaxing.io
sudo mkdir -p /var/www/certbot
sudo ln -s /etc/nginx/sites-available/notion.selfmaxing.io /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
lsb_release -a 2>/dev/null || cat /etc/os-release
sudo systemctl daemon-reload
sudo systemctl enable notion
sudo systemctl start notion
sudo systemctl status notion
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d notion.selfmaxing.io   --redirect   -m don@selfmaxing.io   --agree-tos   --no-eff-email
sudo certbot renew --dry-run
npm run dev -- -p 3000
npm run build
npm run start
npm run build && npm run start 
npm run build && npm run start
rm -Rf *
cd ..
git clone https://github.com/popemistress/notion.git
cp notion/.env.example .
rm -Rf notion/
git clone https://github.com/popemistress/notion.git
cp .env.example notion/
cd notion/
npm install
cp .env.example .env.local
npm run dev
chmod +x setup.sh 
./setup.sh 
npm run dev
cd ..
rm -Rf notion/
ls
npm run build && npm run start
ls /etc/nginx
ls /etc/nginx/sites-available
npm run dev
npm install
ls -la /home/yamz/sites/notion
echo hello
node --version
npm --version
npx --version
pwd
which yarn
./setup.sh
exit
ls
cd sites
ls
cd ..
sudo apt install docker
openssl rand -base64 32
sudo lsof -i :3000
sudo lsof -i :3001
