module.exports = [
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/TextInput.module.css [app-ssr] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "input": "TextInput-module__cv3ruW__input",
});
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$TextInput$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/TextInput.module.css [app-ssr] (css module)");
;
;
function TextInput({ value, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$TextInput$2e$module$2e$css__$5b$app$2d$ssr$5d$__$28$css__module$29$__["default"].input,
        type: "text",
        value: value,
        onChange: (e)=>onChange?.(e.target.value)
    }, void 0, false, {
        fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx",
        lineNumber: 11,
        columnNumber: 5
    }, this);
}
const __TURBOPACK__default__export__ = TextInput;
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/useHomePage.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
function useHomePage() {
    const [cityName, setCityName] = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useState('');
    const LIMIT_CHARACTERS = 3;
    const fetchData = __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].useCallback(async ()=>{
        if (cityName.length < LIMIT_CHARACTERS) {
            return;
        }
        const response = await fetchWeather(cityName);
        console.log('Weather data:', response);
    }, [
        cityName
    ]);
    return {
        cityName,
        setCityName
    };
}
const __TURBOPACK__default__export__ = useHomePage;
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HomePage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/components/TextInput/index.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$useHomePage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/useHomePage.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
function HomePage() {
    const { cityName, setCityName } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$app$2f$pages$2f$HomePage$2f$useHomePage$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Workspace$2f$github$2f$PostgreSQL$2d$playground$2f$front$2d$end$2f$src$2f$components$2f$TextInput$2f$index$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                value: cityName,
                onChange: setCityName
            }, void 0, false, {
                fileName: "[project]/Workspace/github/PostgreSQL-playground/front-end/src/app/pages/HomePage/index.tsx",
                lineNumber: 11,
                columnNumber: 7
            }, this),
            "Debug: ",
            cityName
        ]
    }, void 0, true);
}
}),
"[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

module.exports = __turbopack_context__.r("[project]/Workspace/github/PostgreSQL-playground/front-end/node_modules/next/dist/server/route-modules/app-page/module.compiled.js [app-ssr] (ecmascript)").vendored['react-ssr'].ReactJsxDevRuntime; //# sourceMappingURL=react-jsx-dev-runtime.js.map
}),
];

//# sourceMappingURL=Workspace_github_PostgreSQL-playground_front-end_3fd2814e._.js.map