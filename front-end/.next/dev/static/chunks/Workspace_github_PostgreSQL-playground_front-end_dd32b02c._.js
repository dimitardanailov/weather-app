(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/TextInput.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "input": "TextInput-module__cv3ruW__input",
});
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$TextInput$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/TextInput.module.css [app-client] (css module)");
;
;
function TextInput({ value, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$TextInput$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].input,
        type: "text",
        value: value,
        onChange: (e)=>onChange?.(e.target.value)
    }, void 0, false, {
        fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
_c = TextInput;
const __TURBOPACK__default__export__ = TextInput;
var _c;
__turbopack_context__.k.register(_c, "TextInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/example.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v({"coord":{"lon":7.367,"lat":45.133},"weather":[{"id":501,"main":"Rain","description":"moderate rain","icon":"10d"}],"base":"stations","main":{"temp":284.2,"feels_like":282.93,"temp_min":283.06,"temp_max":286.82,"pressure":1021,"humidity":60,"sea_level":1021,"grnd_level":910},"visibility":10000,"wind":{"speed":4.09,"deg":121,"gust":3.47},"rain":{"1h":2.73},"clouds":{"all":83},"dt":1726660758,"sys":{"type":1,"id":6736,"country":"IT","sunrise":1726636384,"sunset":1726680975},"timezone":7200,"id":3165523,"name":"Province of Turin","cod":200});}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/fetchWeather.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$example$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/example.json (json)");
;
async function fetchWeather(cityName) {
    // const requestUrl = `${WEATHER_API}/data/2.5/weather?q=${cityName}&appid=${WEATHER_KEY}&units=metric`
    return __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$example$2e$json__$28$json$29$__["default"];
/*
  return fetch(requestUrl).then(res => {
    if (!res.ok) {
      throw new Error('Failed to fetch weather data')
    }
    return res.json()
  }) */ }
const __TURBOPACK__default__export__ = fetchWeather;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/constant/index.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "BACKEND_ENDPOINT",
    ()=>BACKEND_ENDPOINT,
    "WEATHER_API",
    ()=>WEATHER_API,
    "WEATHER_KEY",
    ()=>WEATHER_KEY
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const WEATHER_API = 'https://api.openweathermap.org';
const WEATHER_KEY = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_WEATHER_KEY ?? '7f0b26d20a00c6cf7ce8e6ff7986846b';
const BACKEND_ENDPOINT = 'http://localhost:8000';
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/fetchCitiesAPI.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/constant/index.ts [app-client] (ecmascript)");
;
const fetchCitiesAPI = async ()=>{
    const citiesENDPOINT = `${__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$constant$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BACKEND_ENDPOINT"]}/cities`;
    const response = await fetch(citiesENDPOINT);
    const data = await response.json();
    console.log('Fetched cities:', data);
    const cities = data.cities;
    return cities;
};
const __TURBOPACK__default__export__ = fetchCitiesAPI;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/useHomePage.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$fetchWeather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/fetchWeather.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$fetchCitiesAPI$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/proxy/fetchCitiesAPI.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
;
;
function useHomePage() {
    _s();
    const [cityName, setCityName] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState('');
    const LIMIT_CHARACTERS = 3;
    const [loading, setLoading] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(false);
    const [error, setError] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState(null);
    const [cities, setCities] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState([]);
    const fetchData = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useHomePage.useCallback[fetchData]": async ()=>{
            if (cityName.length < LIMIT_CHARACTERS) {
                return;
            }
            const response = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$fetchWeather$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(cityName);
            console.log('Weather data:', response);
        }
    }["useHomePage.useCallback[fetchData]"], [
        cityName
    ]);
    const saveCityName = async ()=>{
        console.log('New city name:', cityName);
    };
    const fetchCities = async ()=>{
        setLoading(true);
        try {
            const fetchedCities = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$proxy$2f$fetchCitiesAPI$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
            setCities(fetchedCities);
        } catch (error) {
            setError(error.message);
        } finally{
            setLoading(false);
        }
    };
    return {
        cityName,
        setCityName,
        saveCityName,
        fetchData,
        fetchCities,
        cities,
        loading
    };
}
_s(useHomePage, "8Q2JVYapHKssL7sFIWhQTb1nEj4=");
const __TURBOPACK__default__export__ = useHomePage;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/HomePage.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "container": "HomePage-module__YoC8EG__container",
});
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/Button.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "button": "Button-module__MIjsYa__button",
});
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$Button$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/Button.module.css [app-client] (css module)");
;
;
function Button({ label, onClick }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: onClick,
        type: "button",
        className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$Button$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].button,
        children: label
    }, void 0, false, {
        fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/index.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_c = Button;
const __TURBOPACK__default__export__ = Button;
var _c;
__turbopack_context__.k.register(_c, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/Cities.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "cityItem": "Cities-module__CAd_pG__cityItem",
  "header": "Cities-module__CAd_pG__header",
});
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/useCities.ts [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
;
function useCities({ cities }) {
    _s();
    const [cityItems, setItems] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useState([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useCities.useEffect": ()=>{
            if (cities.length === cityItems.length) {
                return;
            }
            const items = cities.map({
                "useCities.useEffect.items": (city)=>{
                    return {
                        city,
                        weather: 'Sunny'
                    };
                }
            }["useCities.useEffect.items"]);
            setItems(items);
        }
    }["useCities.useEffect"], [
        cities,
        cityItems.length
    ]);
    const featchWeatherForCity = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "useCities.useCallback[featchWeatherForCity]": async (city)=>{}
    }["useCities.useCallback[featchWeatherForCity]"], []);
    return {
        cityItems,
        featchWeatherForCity
    };
}
_s(useCities, "iYg70rdvQUCNhU1I1e4L5uq1gmU=");
const __TURBOPACK__default__export__ = useCities;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$Cities$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/Cities.module.css [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$useCities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/useCities.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
;
;
;
function Cities({ cities }) {
    _s();
    const { cityItems, featchWeatherForCity } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$useCities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])({
        cities
    });
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$Cities$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].header,
                children: "Cities"
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$Cities$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                children: cityItems.map((cityItem)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$Cities$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].cityItem,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: cityItem.city.name
                            }, void 0, false, {
                                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx",
                                lineNumber: 22,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                label: `Weather Details`,
                                onClick: ()=>featchWeatherForCity(cityItem.city)
                            }, void 0, false, {
                                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this)
                        ]
                    }, cityItem.city.id, true, {
                        fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx",
                        lineNumber: 21,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
_s(Cities, "abh2HBoOxjrm25ozSCZw4oMWnW4=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$useCities$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = Cities;
const __TURBOPACK__default__export__ = Cities;
var _c;
__turbopack_context__.k.register(_c, "Cities");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$useHomePage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/useHomePage.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$HomePage$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/HomePage.module.css [app-client] (css module)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Button/index.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/Cities/index.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
function HomePage() {
    _s();
    const { cityName, setCityName, saveCityName, cities, fetchCities } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$useHomePage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$HomePage$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].container,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                value: cityName,
                onChange: setCityName
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
                lineNumber: 16,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                label: "Fetch Weather",
                onClick: saveCityName
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Button$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                label: "Fetch Cities",
                onClick: fetchCities
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$Cities$2f$index$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                cities: cities
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
}
_s(HomePage, "AmKkF33CXqgjEYNw42gDX41JQSU=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$useHomePage$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
    ];
});
_c = HomePage;
var _c;
__turbopack_context__.k.register(_c, "HomePage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "use strict";
"production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
'use strict';
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),
]);

//# sourceMappingURL=Workspace_github_PostgreSQL-playground_front-end_dd32b02c._.js.map