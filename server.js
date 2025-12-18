const path = require('path');
const express = require('express');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));

});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});


app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {

        return res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Error</title>
                <link rel="stylesheet" href="styles.css"> 
            </head>
            <body>
                <div class="container">
                    <p style="color: red;">Invalid input. Please enter positive numbers for weight and height.</p>
                    <p><a href="/">Go Back</a></p>
                </div>
            </body>
            </html>
        `);
    }

    const bmi = (weight / (height * height)).toFixed(2);

    let category = '';
    let categoryClass = '';
    
    if (bmi < 18.5) {
        category = 'Underweight'; 
        categoryClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 24.9) {
        category = 'Normal weight'; 
        categoryClass = 'normal-weight';
    } else if (bmi >= 25 && bmi < 29.9) {
        category = 'Overweight'; 
        categoryClass = 'overweight';
    } else {
        category = 'Obese';
        categoryClass = 'obese';
    }

    const resultPageHTML = `
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>BMI Result</title>
            <link rel="stylesheet" href="styles.css"> 
        </head>
        <body>
            <div class="container">
                <div class="result-box ${categoryClass}">
                    <h2>Your BMI Result</h2>
                    <p>BMI Value: <strong>${bmi}</strong></p>
                    <p>Category: <strong>${category}</strong></p>
                </div>
                <p><a href="/">Calculate Another BMI</a></p>
            </div>
        </body>
        </html>
    `;

    res.send(resultPageHTML);
});