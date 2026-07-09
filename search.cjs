const https = require('https');
https.get('https://unsplash.com/s/photos/perfume-bottle', {
  headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
}, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    const matches = data.match(/https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9-]+/g);
    if(matches) console.log(Array.from(new Set(matches)).slice(0, 10).join('\n'));
  });
});
