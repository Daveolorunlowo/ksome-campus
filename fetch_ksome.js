const https = require('https');

https.get('https://ksomeproductions.vercel.app/assets/index-C6PZA6v9.js', (res) => {
  let data = '';
  res.on('data', chunk => { data += chunk; });
  res.on('end', () => {
    const strings = data.match(/(["'])(?:(?=(\\?))\2.)*?\1/g);
    if(strings) {
      const filtered = strings.map(s => s.slice(1, -1)).filter(s => s.length > 20 && !s.includes('{') && !s.includes('<'));
      console.log("EXTRACTED STRINGS:", [...new Set(filtered)].slice(0, 50));
    }
  });
});
