# 🌤️ Weather App

A modern, responsive weather application built with React and Vite that provides real-time weather information for cities worldwide. The app features beautiful weather icons, detailed weather metrics, and an intuitive user interface.

![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.2-646CFF?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.13-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🔍 **City Search**: Search for weather information by city name
- 🌡️ **Temperature Display**: Real-time temperature in Celsius
- 🌍 **Geographic Information**: View city, country, latitude, and longitude
- 💨 **Wind Speed**: Current wind speed in km/h
- 💧 **Humidity**: Current humidity percentage
- 🎨 **Dynamic Weather Icons**: Beautiful SVG icons that change based on weather conditions and time of day
- 📱 **Responsive Design**: Clean, modern UI built with Tailwind CSS
- ⚡ **Fast Performance**: Powered by Vite for lightning-fast development and builds
- 🔄 **Error Handling**: Graceful handling of invalid city names and API errors
- ⌨️ **Keyboard Support**: Press Enter to search

## 🛠️ Tech Stack

- **React** 19.1.1 - UI library
- **Vite** 7.1.2 - Build tool and dev server
- **Tailwind CSS** 4.1.13 - Utility-first CSS framework
- **React Icons** 5.0.0 - Icon library
- **OpenWeatherMap API** - Weather data provider

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd Weather_App
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up API Key**
   
   Get your free API key from [OpenWeatherMap](https://openweathermap.org/api)
   
   In `src/Components/Weather.jsx`, replace the API key:
   ```jsx
   const api_key = "YOUR_API_KEY_HERE";
   ```
   
   > ⚠️ **Note**: For production, consider using environment variables instead of hardcoding the API key.

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory. You can preview the production build with:

```bash
npm run preview
```

## 🎯 Usage

1. Enter a city name in the search box
2. Press **Enter** or click the search icon
3. View detailed weather information including:
   - Weather icon (changes based on conditions)
   - Temperature in Celsius
   - City and country name
   - Geographic coordinates (latitude/longitude)
   - Humidity percentage
   - Wind speed

## 📁 Project Structure

```
Weather_App/
├── public/
│   └── weather.svg
├── src/
│   ├── assets/
│   │   ├── clear-day.svg
│   │   ├── clear-night.svg
│   │   ├── cloudy-3-day.svg
│   │   ├── cloudy-3-night.svg
│   │   ├── cloudy.svg
│   │   ├── fog-day.svg
│   │   ├── fog-night.svg
│   │   ├── rainy-3-day.svg
│   │   ├── rainy-3-night.svg
│   │   ├── snowy-3-day.svg
│   │   ├── snowy-3-night.svg
│   │   ├── thunderstorms-day.svg
│   │   ├── thunderstorms-night.svg
│   │   └── wind.svg
│   ├── Components/
│   │   ├── Weather.jsx      # Main weather component with search
│   │   └── Details.jsx      # Weather details display component
│   ├── App.jsx              # Main app component
│   ├── main.jsx            # Application entry point
│   └── index.css           # Global styles
├── package.json
├── vite.config.js
└── README.md
```

## 🔑 API Configuration

This app uses the [OpenWeatherMap API](https://openweathermap.org/api). To get started:

1. Sign up for a free account at [OpenWeatherMap](https://openweathermap.org/api)
2. Generate an API key from your dashboard
3. Replace the API key in the code

**Important**: The free tier has rate limits. For production use, consider:
- Using environment variables for API keys
- Implementing API key rotation
- Adding caching to reduce API calls

## 🎨 Weather Icons

The app displays different weather icons based on:
- Weather conditions (clear, cloudy, rain, snow, thunderstorm, fog)
- Time of day (day/night variations)
- OpenWeatherMap icon codes (01d, 01n, 02d, etc.)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🐛 Known Issues

- API key is currently hardcoded (should use environment variables in production)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Jai**

---

⭐ If you found this project helpful, please consider giving it a star!
