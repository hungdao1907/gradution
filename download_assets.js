const https = require('https');
const fs = require('fs');
const path = require('path');

const baseUrl = 'https://thumoi-graduation.vercel.app';

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function downloadBinary(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  const html = await get(baseUrl + '/');
  const jsMatch = html.match(/src="(\/assets\/[^"]+\.js)"/g);
  const cssMatch = html.match(/href="(\/assets\/[^"]+\.css)"/g);
  const iconMatch = html.match(/href="(\/assets\/[^"]+\.png)"/g);

  const assets = new Set();
  
  if (iconMatch) iconMatch.forEach(m => assets.add(m.match(/href="([^"]+)"/)[1]));

  const jsUrls = jsMatch ? jsMatch.map(m => m.match(/src="([^"]+)"/)[1]) : [];
  const cssUrls = cssMatch ? cssMatch.map(m => m.match(/href="([^"]+)"/)[1]) : [];

  for (const url of [...jsUrls, ...cssUrls]) {
    const content = await get(baseUrl + url);
    // Find things that look like asset URLs
    const matches = content.match(/\/assets\/[^"'`\s\)]+\.(png|jpe?g|svg|webp|gif|ttf|woff2?|mp3|mp4)/gi);
    if (matches) {
      matches.forEach(m => assets.add(m));
    }
  }

  const outDir = path.join(__dirname, 'public', 'assets_cloned');
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

  console.log(`Found ${assets.size} assets to download...`);
  
  for (const asset of assets) {
    const filename = path.basename(asset);
    const dest = path.join(outDir, filename);
    console.log(`Downloading ${asset}...`);
    await downloadBinary(baseUrl + asset, dest);
  }
  
  console.log('Done!');
}
main();
