First create project using "npx create-expo-app@latest"
// https://reactnative.dev/docs/environment-setup
next run project using "npx expo start"

then next run command "npm run reset-project" -- enter "n"

@ install some pack for first stage
npm i nativewind tailwindcss react-native-reanimated react-native-safe-area-context

@ next init tailwdcss
npx tailwindcss init

after added this config into -- tailwindcss.config.js

/** @type {import('tailwindcss').Config} \*/
module.exports = {
content: ["./app/**/.{js,jsx,ts,tsx}", "./components/\*\*/.{js,jsx,ts,tsx}"],
presets: [require("nativewind/preset")],
theme: {
extend: {},
},
plugins: [],
};

then added "global.css" file in app folder and added
@tailwind base;
@tailwind components;
@tailwind utilities;
this

@ then create file in root dir "babel.config.js" -- create manually then added
module.exports = function (api) {
api.cache(true);
return {
presets: [
["babel-preset-expo", { jsxImportSource: "nativewind" }],
"nativewind/babel",
],
};
};

@ then create metro bundle open in terminal added
npx expo customize metro.config.js
after create file then override this code

const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(\_\_dirname)

module.exports = withNativeWind(config, { input: './app/global.css' })

---

then added inside root app \_layout.tsx import global.css "./global.css"

@then also create file in root dir manually
nativewind-env.d.ts
then added this line
/// <reference types="nativewind/types" />

@ then chane metro config file
./global.css to ./app/global.css
