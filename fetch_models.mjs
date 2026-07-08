import fetch from 'node-fetch';
fetch('https://openrouter.ai/api/v1/models').then(r=>r.json()).then(data => {
  const free = data.data.filter(m => m.pricing && m.pricing.prompt === '0' && m.pricing.completion === '0');
  console.log(free.map(m => m.id).join('\n'));
})
