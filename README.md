# Weather Forecast App

A simple and elegant weather forecast application that provides real-time weather information for locations in Singapore. The application features a dynamic theme that changes based on the time of day, creating a visually appealing experience for the user.

## Features

-   **Current Weather:** Get the current temperature, humidity, and wind speed for any location in Singapore.
-   **Air Quality:** Check the current air quality index.
-   **24-Hour Forecast:** View the weather forecast for the next 24 hours.
-   **4-Day Forecast:** Get a 4-day weather outlook.
-   **Dynamic Sky Theme:** The application's background and accent colors change based on the time of day, mimicking the sky.
-   **Search:** Find weather information for specific locations in Singapore.

## APIs Used

-   [OpenWeatherMap API](https://openweathermap.org/api) - For current weather and air quality data.
-   [Nominatim API](https://nominatim.org/release-docs/develop/api/Search/) - For geocoding location searches.
-   [data.gov.sg Real-time Weather Readings](https://data.gov.sg/dataset/realtime-weather-readings) - For 24-hour and 4-day weather forecasts in Singapore.

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

-   npm
    ```sh
    npm install npm@latest -g
    ```
-   You will need to get a free API key from [OpenWeatherMap](https://openweathermap.org/api) to run the application.

### Installation

1.  Clone the repo
    ```sh
    git clone https://github.com/your_username_/weather-forecast-app.git
    ```
2.  Install NPM packages
    ```sh
    npm install
    ```
3.  Create a `.env` file in the root of the project and add your OpenWeatherMap API key like this:
    ```
    REACT_APP_WEATHER_API_KEY=your_api_key
    ```

### Running the app

```sh
npm start
```

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

## Available Scripts

In the project directory, you can run:

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

