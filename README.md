# WhatsApp Chatbot

Bot simple para WhatsApp con comandos usando **Baileys** (no requiere navegador).

## Requisitos

- Node.js 18 o superior

## Instalación

1. Abre una terminal en `c:\Users\USER\Downloads\whatsapp-chatbot`
2. Ejecuta:

```bash
npm install
```

## Uso

```bash
npm start
```

- Aparecerá un QR en la terminal.
- Escanea el QR con WhatsApp en tu teléfono.
- Envía el comando `/help` en el chat para ver los comandos.

## Comandos

### Juegos 🎮
- `/ppt <piedra|papel|tijera>` - Jugar piedra papel tijera
- `/trivia` - Pregunta de trivia
- `/gay` - Porcentaje gay
- `/simp` - Porcentaje simp
- `/ship <nombre1> <nombre2>` - Ship entre dos personas

### Mensajes 💬
- `/hola` - Saludo
- `/amor` - Mensaje romántico
- `/say <texto>` - Repite el texto

### Info ℹ️
- `/info` - Información del bot
- `/clima <ciudad>` - Clima actual (necesita API key)
- `/tiempo` - Contador de tiempo juntos

### Multimedia 🎨
- `/sticker` - Convierte imagen a sticker (responde a una imagen)
- `/meme` - Meme aleatorio

### Sistema ⚙️
- `/start` - Reactivar el bot
- `/stop` - Pausar el bot

## Configuración

Para el comando `/clima`, obtén una API key gratuita de [OpenWeatherMap](https://openweathermap.org/api) y reemplaza `'TU_API_KEY_AQUI'` en `index.js`.

## Nota

El bot usa `useMultiFileAuthState`, así que guarda la sesión en la carpeta `auth_info_baileys`. Si quieres desconectar, borra esa carpeta y reinicia.
