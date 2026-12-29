const express = require('express');
const fs = require('fs');

const app = express();

// Create HTML files
fs.mkdirSync('pages', { recursive: true });

fs.writeFileSync('pages/home.html', `
<html>
<body>
<h1>Welcome to Home Page</h1>
</body>
</html>
`);

fs.writeFileSync('pages/about.html', `
<html>
<body>
<h1>About Us</h1>
<p>This is About Page.</p>
</body>
</html>
`);

fs.writeFileSync('pages/contact.html', `
<html>
<body>
<h1>Contact Us</h1>
<p>This is Contact Page.</p>
</body>
</html>
`);

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/pages/home.html');
});

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/pages/about.html');
});

app.get('/contact', (req, res) => {
    res.sendFile(__dirname + '/pages/contact.html');
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});