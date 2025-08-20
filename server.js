const express = require('express');
const cors = require('cors');
const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

const app = express();
app.use(cors());

app.get('/download', async (req, res) => {
    const fileUrl = req.query.url;
    if (!fileUrl) {
        return res.status(400).send('URL is required.');
    }
    try {
        const response = await fetch(fileUrl);
        if (!response.ok) {
            throw new Error(`Failed to fetch: ${response.statusText}`);
        }
        res.set({
            'Content-Type': response.headers.get('Content-Type') || 'application/octet-stream',
            'Content-Disposition': `attachment; filename="${fileUrl.split('/').pop()}"`
        });
        response.body.pipe(res);
    } catch (error) {
        res.status(500).send('Proxy error.');
        console.error(error);
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Proxy running on http://localhost:${PORT}`));