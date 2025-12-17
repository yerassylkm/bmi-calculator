// server.js
const path = require('path');
const express = require('express');
const app = express();
const port = 3000;

// Middleware для обработки входящих данных формы (если POST используется)
app.use(express.urlencoded({ extended: true }));

// Middleware для обслуживания статических файлов (CSS, HTML)
app.use(express.static('public'));

// Маршрут GET / (должен отображать форму)
app.get('/', (req, res) => {
    // Поскольку вы настроили express.static('public'), 
    // Express автоматически отобразит public/index.html, 
    // если в URL нет дальнейшего пути.
    // Или вы можете явно отправить файл, если это необходимо:
    // res.sendFile(__dirname + '/public/index.html');
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
    // На этом шаге мы просто убедимся, что сервер работает.
    // Фактическая форма будет в index.html
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

// server.js (ФИНАЛЬНАЯ ЧИСТАЯ ВЕРСИЯ БЛОКА app.post)

app.post('/calculate-bmi', (req, res) => {
    const weight = parseFloat(req.body.weight);
    const height = parseFloat(req.body.height);

    // 1. Валидация
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        // Возвращаем стилизованную страницу с ошибкой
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

    // 2. Расчет BMI:
    const bmi = (weight / (height * height)).toFixed(2);

    // 3. Определение Категории и класса для CSS (ЧИСТЫЙ КОД)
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

    // 4. Формирование ПОЛНОЙ HTML-страницы с результатом и ссылкой на CSS:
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

    // Отображение результата на веб-странице (ЧИСТЫЙ КОД)
    res.send(resultPageHTML);
});