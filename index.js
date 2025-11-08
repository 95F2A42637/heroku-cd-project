const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000; 

app.get('/', (req, res) => {
  // Logic to determine the environment (Review, Staging, or Production)
  const version = process.env.HEROKU_APP_NAME ? process.env.HEROKU_APP_NAME.includes('review') ? 'Review' : 'Staging/Production' : 'Local';

  res.send(`
    <h1>Cloud Project: Heroku Deployment</h1>
    <p>This application is running on a **${version}** environment.</p>
    <p>Current Feature Test: **Welcome to the baseline version!**</p>
    <p>This page was served by the Heroku platform.</p>
  `);
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});