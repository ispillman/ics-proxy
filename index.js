import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());

app.get('/ics-proxy', async (req, res) => {
  const url = req.query.url;
  if (!url || !/^https:\/\/outlook\.office365\.com\/.*\.ics$/.test(url)) {
    return res.status(400).send('Invalid or missing URL parameter.');
  }
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error(`Status ${resp.status}`);
    const text = await resp.text();
    res.type('text/calendar').send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to fetch ICS.');
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
