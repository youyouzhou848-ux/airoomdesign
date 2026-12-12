const apiKey = process.env.EVOLINK_API_KEY;

const requestBody = {
  model: 'sora-2',
  prompt: '一只猫',
  aspect_ratio: '16:9',
  duration: 10,
  remove_watermark: true,
};

console.log('Request body size:', JSON.stringify(requestBody).length, 'bytes');
console.log('Prompt length:', requestBody.prompt.length, 'characters');

fetch('https://api.evolink.ai/v1/videos/generations', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(requestBody),
})
  .then(res => res.json())
  .then(data => {
    console.log('Response:', data);
  })
  .catch(err => {
    console.error('Error:', err.message);
  });
