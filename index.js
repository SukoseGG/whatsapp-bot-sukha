const wppconnect = require('@wppconnect-team/wppconnect');
const axios = require('axios');

let botActivo = true;

// Función para calcular porcentaje aleatorio
function getRandomPercentage() {
    return Math.floor(Math.random() * 101);
}

// Función para ship
function shipNames(name1, name2) {
    const percentage = getRandomPercentage();
    let message = `💕 Ship entre ${name1} y ${name2}: ${percentage}% de compatibilidad!\n`;
    if (percentage > 80) message += '¡Pareja perfecta! 🔥';
    else if (percentage > 50) message += 'Buena química 💖';
    else message += 'Mejor como amigos 😅';
    return message;
}

// Función para piedra papel tijera
function playPPT(choice) {
    const options = ['piedra', 'papel', 'tijera'];
    const botChoice = options[Math.floor(Math.random() * 3)];
    let result = `Tú: ${choice}\nBot: ${botChoice}\n\n`;

    if (choice === botChoice) {
        result += '¡Empate! 🤝';
    } else if (
        (choice === 'piedra' && botChoice === 'tijera') ||
        (choice === 'papel' && botChoice === 'piedra') ||
        (choice === 'tijera' && botChoice === 'papel')
    ) {
        result += '¡Ganaste! 🎉';
    } else {
        result += 'Perdiste 😢';
    }
    return result;
}

// Trivia simple
const triviaQuestions = [
    { question: '¿Cuál es la capital de Perú?', answer: 'Lima' },
    { question: '¿Cuántos continentes hay?', answer: '7' },
    { question: '¿Cuál es el río más largo del mundo?', answer: 'Amazonas' },
    { question: '¿Qué animal es conocido como el rey de la selva?', answer: 'León' },
    { question: '¿Cuántos planetas hay en el sistema solar?', answer: '8' }
];

let currentTrivia = null;

wppconnect.create({
    session: 'bot-session',
    catchQR: (base64Qrimg, asciiQR) => {
        console.log('Escanea este QR con tu WhatsApp:');
        console.log(asciiQR);
    },
    logQR: false
})
.then((client) => {
    console.log('✅ Bot de WhatsApp conectado.');

    client.onMessage(async (message) => {
        const text = message.body.trim();
        const command = text.toLowerCase();

        // Comandos que funcionan siempre (incluso si el bot está pausado)
        if (command === '/start') {
            if (botActivo) {
                return client.sendText(message.from, '🤖 El bot ya está activo.');
            }
            botActivo = true;
            return client.sendText(message.from, '✅ Bot reactivado. ¡Hola de nuevo!');
        }

        if (command === '/stop') {
            if (!botActivo) {
                return client.sendText(message.from, '🤖 El bot ya está pausado.');
                return;
            }
            botActivo = false;
            return client.sendText(message.from, '⏸️ Bot pausado. Envía /start para reactivarlo.');
        }

        // Si el bot está pausado, no responde a otros comandos
        if (!botActivo) {
            return;
        }

        if (command === '/help') {
            const helpText = `*Comandos disponibles:*\n\n` +
                `🎮 *Juegos:*\n` +
                `/ppt <piedra|papel|tijera> - Jugar piedra papel tijera\n` +
                `/trivia - Pregunta de trivia\n` +
                `/gay - Porcentaje gay\n` +
                `/simp - Porcentaje simp\n` +
                `/ship <nombre1> <nombre2> - Ship entre dos personas\n\n` +
                `💬 *Mensajes:*\n` +
                `/hola - Saludo\n` +
                `/amor - Mensaje romántico\n` +
                `/say <texto> - Repite tu mensaje\n\n` +
                `ℹ️ *Info:*\n` +
                `/info - Información del bot\n` +
                `/clima <ciudad> - Clima actual\n` +
                `/tiempo - Contador de tiempo juntos\n\n` +
                `🎨 *Multimedia:*\n` +
                `/sticker - Convierte imagen a sticker (responde a una imagen)\n` +
                `/meme - Meme aleatorio\n\n` +
                `⚙️ *Sistema:*\n` +
                `/start - Reactivar el bot\n` +
                `/stop - Pausar el bot`;

            return client.sendText(message.from, helpText);
        }

        if (command === '/hola') {
            return client.sendText(message.from, 'Hola! Soy tu bot de WhatsApp. 😊');
        }

        if (command === '/info') {
            return client.sendText(message.from, 'Bot creado para ti, Fabian. Usa /help para ver comandos.');
        }

        if (command === '/amor') {
            return client.sendText(message.from, 'Te quiero mucho, V! 💖');
        }

        if (command.startsWith('/say ')) {
            const replyText = text.substring(5).trim();
            if (!replyText) {
                return client.sendText(message.from, 'Escribe algo después de /say.');
            }
            return client.sendText(message.from, replyText);
        }

        if (command === '/gay') {
            const percentage = getRandomPercentage();
            return client.sendText(message.from, `🌈 Eres ${percentage}% gay!`);
        }

        if (command === '/simp') {
            const percentage = getRandomPercentage();
            return client.sendText(message.from, `💔 Eres ${percentage}% simp!`);
        }

        if (command.startsWith('/ship ')) {
            const parts = text.substring(6).trim().split(' ');
            if (parts.length < 2) {
                return client.sendText(message.from, 'Uso: /ship <nombre1> <nombre2>');
            }
            const name1 = parts[0];
            const name2 = parts.slice(1).join(' ');
            return client.sendText(message.from, shipNames(name1, name2));
        }

        if (command.startsWith('/ppt ')) {
            const choice = text.substring(5).trim().toLowerCase();
            if (!['piedra', 'papel', 'tijera'].includes(choice)) {
                return client.sendText(message.from, 'Elige: piedra, papel o tijera');
            }
            return client.sendText(message.from, playPPT(choice));
        }

        if (command === '/trivia') {
            if (currentTrivia) {
                return client.sendText(message.from, 'Ya hay una trivia activa. Responde primero.');
            }
            const randomQuestion = triviaQuestions[Math.floor(Math.random() * triviaQuestions.length)];
            currentTrivia = { question: randomQuestion.question, answer: randomQuestion.answer.toLowerCase() };
            return client.sendText(message.from, `❓ ${randomQuestion.question}\n\nResponde con la respuesta correcta.`);
        }

        if (currentTrivia && text.toLowerCase() === currentTrivia.answer) {
            client.sendText(message.from, '¡Correcto! 🎉');
            currentTrivia = null;
        } else if (currentTrivia && text.toLowerCase() !== currentTrivia.answer && !text.startsWith('/')) {
            client.sendText(message.from, `Incorrecto. La respuesta era: ${currentTrivia.answer}`);
            currentTrivia = null;
        }

        if (command.startsWith('/clima ')) {
            const city = text.substring(7).trim();
            if (!city) {
                return client.sendText(message.from, 'Uso: /clima <ciudad>');
            }
            try {
                const apiKey = 'TU_API_KEY_AQUI'; // Reemplaza con tu API key de OpenWeatherMap
                const response = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=es`);
                const data = response.data;
                const weather = `🌤️ Clima en ${data.name}:\n` +
                    `Temperatura: ${data.main.temp}°C\n` +
                    `Descripción: ${data.weather[0].description}\n` +
                    `Humedad: ${data.main.humidity}%`;
                return client.sendText(message.from, weather);
            } catch (error) {
                return client.sendText(message.from, 'No pude obtener el clima. Verifica la ciudad.');
            }
        }

        if (command === '/tiempo') {
            const together = new Date(2024, 3, 7); // 7 de abril 2024
            const now = new Date();
            const diff = now - together;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);
            return client.sendText(message.from, `⏰ Tiempo juntos:\n${days} días, ${hours} horas, ${minutes} minutos, ${seconds} segundos 💕`);
        }

        if (command === '/sticker' && message.type === 'image') {
            try {
                const media = await client.downloadMedia(message);
                // Wppconnect tiene conversión a sticker integrada
                return client.sendImageAsSticker(message.from, media);
            } catch (error) {
                return client.sendText(message.from, 'Error al crear sticker.');
            }
        }

        if (command === '/meme') {
            try {
                const response = await axios.get('https://meme-api.herokuapp.com/gimme');
                const meme = response.data;
                return client.sendImage(message.from, meme.url, 'meme.jpg', meme.title);
            } catch (error) {
                return client.sendText(message.from, 'No pude obtener un meme ahora.');
            }
        }
    });
})
.catch((error) => {
    console.error('Error al conectar:', error);
});
