module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/zustand/esm/react.mjs [app-ssr] (ecmascript)");
;
const initialMapViewState = {
    longitude: 77.2090,
    latitude: 28.6139,
    zoom: 10,
    pitch: 0,
    bearing: 0
};
const initialTimeState = {
    selectedYear: 2023,
    isPlaying: false,
    playSpeed: 1,
    mode: 'historical'
};
const initialLayerState = {
    showAOD: false,
    showNDVI: false,
    showTemp: false,
    showOSI: true,
    viewMode: '2d'
};
const defaultBudgetConfig = {
    totalBudget: 5000000,
    costPerTree: 120,
    treesPerHectare: 400,
    plantableAreaPerGrid: 8
};
const useAppStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$zustand$2f$esm$2f$react$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["create"])((set)=>({
        ...initialTimeState,
        ...initialLayerState,
        mapViewState: initialMapViewState,
        selectedFeature: null,
        selectedPlantationLocation: null,
        isLoading: false,
        error: null,
        // Engine states
        activeEngine: 'osi',
        survivalData: null,
        budgetConfig: defaultBudgetConfig,
        optimizationResult: null,
        roiResult: null,
        simulationSnapshots: null,
        simulationYear: 2025,
        setSelectedYear: (year)=>set({
                selectedYear: year
            }),
        setIsPlaying: (playing)=>set({
                isPlaying: playing
            }),
        setPlaySpeed: (speed)=>set({
                playSpeed: speed
            }),
        setMode: (mode)=>set({
                mode,
                selectedYear: mode === 'forecast' ? 2024 : 2023
            }),
        setViewMode: (viewMode)=>set({
                viewMode
            }),
        toggleLayer: (layer)=>set((state)=>({
                    [layer]: !state[layer]
                })),
        setMapViewState: (newState)=>set((state)=>({
                    mapViewState: {
                        ...state.mapViewState,
                        ...newState
                    }
                })),
        setSelectedFeature: (feature)=>set({
                selectedFeature: feature
            }),
        setSelectedPlantationLocation: (location)=>set({
                selectedPlantationLocation: location
            }),
        setLoading: (loading)=>set({
                isLoading: loading
            }),
        setError: (error)=>set({
                error
            }),
        setActiveEngine: (engine)=>set({
                activeEngine: engine
            }),
        setSurvivalData: (data)=>set({
                survivalData: data
            }),
        setBudgetConfig: (config)=>set((state)=>({
                    budgetConfig: {
                        ...state.budgetConfig,
                        ...config
                    }
                })),
        setOptimizationResult: (result)=>set({
                optimizationResult: result
            }),
        setROIResult: (result)=>set({
                roiResult: result
            }),
        setSimulationSnapshots: (snapshots)=>set({
                simulationSnapshots: snapshots
            }),
        setSimulationYear: (year)=>set({
                simulationYear: year
            }),
        reset: ()=>set({
                ...initialTimeState,
                ...initialLayerState,
                mapViewState: initialMapViewState,
                selectedFeature: null,
                selectedPlantationLocation: null,
                isLoading: false,
                error: null,
                activeEngine: 'osi',
                survivalData: null,
                budgetConfig: defaultBudgetConfig,
                optimizationResult: null,
                roiResult: null,
                simulationSnapshots: null,
                simulationYear: 2025
            })
    }));
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TimeControl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
function TimeControl({ onYearChange }) {
    const { selectedYear, isPlaying, playSpeed, mode, setSelectedYear, setIsPlaying, setPlaySpeed, setMode } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const timer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const years = mode === 'historical' ? [
        2019,
        2020,
        2021,
        2022,
        2023
    ] : [
        2024
    ];
    const min = Math.min(...years), max = Math.max(...years);
    const pct = max === min ? 100 : (selectedYear - min) / (max - min) * 100;
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (isPlaying && mode === 'historical') {
            timer.current = setInterval(()=>{
                setSelectedYear((y)=>{
                    const next = y >= max ? min : y + 1;
                    onYearChange(next);
                    return next;
                });
            }, 2000 / playSpeed);
        } else {
            if (timer.current) {
                clearInterval(timer.current);
                timer.current = null;
            }
        }
        return ()=>{
            if (timer.current) clearInterval(timer.current);
        };
    }, [
        isPlaying,
        playSpeed,
        mode,
        min,
        max,
        setSelectedYear,
        onYearChange
    ]);
    const set = (y)=>{
        setSelectedYear(y);
        onYearChange(y);
    };
    const setModeWrapped = (m)=>{
        setMode(m);
        setIsPlaying(false);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel",
        style: {
            padding: 0,
            overflow: 'hidden'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '14px 16px',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 16
                                },
                                children: "⏱️"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 14,
                                    fontWeight: 700
                                },
                                children: "Time Control"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 33,
                        columnNumber: 9
                    }, this),
                    isPlaying && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            gap: 3
                        },
                        children: [
                            0,
                            1,
                            2
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                style: {
                                    width: 3,
                                    height: 12,
                                    borderRadius: 2,
                                    background: 'var(--cyan)'
                                },
                                animate: {
                                    scaleY: [
                                        0.4,
                                        1,
                                        0.4
                                    ]
                                },
                                transition: {
                                    duration: 0.8,
                                    repeat: Infinity,
                                    delay: i * 0.15
                                }
                            }, i, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 40,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 38,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 16
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            background: 'rgba(0,0,0,0.5)',
                            border: '1px solid var(--border)',
                            borderRadius: 10,
                            padding: 4,
                            gap: 4
                        },
                        children: [
                            'historical',
                            'forecast'
                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setModeWrapped(m),
                                style: {
                                    flex: 1,
                                    padding: '8px 0',
                                    borderRadius: 8,
                                    border: 'none',
                                    cursor: 'pointer',
                                    fontSize: 12,
                                    fontWeight: 700,
                                    textTransform: 'capitalize',
                                    transition: 'all .2s',
                                    background: mode === m ? m === 'historical' ? 'rgba(0,229,255,0.18)' : 'rgba(179,136,255,0.18)' : 'transparent',
                                    border: mode === m ? `1px solid ${m === 'historical' ? 'rgba(0,229,255,0.35)' : 'rgba(179,136,255,0.35)'}` : '1px solid transparent',
                                    color: mode === m ? m === 'historical' ? 'var(--cyan)' : 'var(--purple)' : 'var(--text-3)'
                                },
                                children: [
                                    m === 'historical' ? 'Historical' : 'Forecast',
                                    m === 'forecast' && mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "breathe",
                                        style: {
                                            display: 'inline-block',
                                            width: 6,
                                            height: 6,
                                            borderRadius: '50%',
                                            background: 'var(--purple)',
                                            marginLeft: 6,
                                            verticalAlign: 'middle'
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 61,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, m, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 52,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 50,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                        mode: "wait",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                            initial: {
                                opacity: 0,
                                y: -6
                            },
                            animate: {
                                opacity: 1,
                                y: 0
                            },
                            exit: {
                                opacity: 0,
                                y: 6
                            },
                            style: {
                                textAlign: 'center'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "display gradient-cyan",
                                    style: {
                                        fontSize: 48,
                                        fontWeight: 900,
                                        lineHeight: 1
                                    },
                                    children: selectedYear
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this),
                                mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        marginTop: 8,
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        padding: '4px 12px',
                                        borderRadius: 20,
                                        background: 'var(--purple-a10)',
                                        border: '1px solid var(--purple-a20)'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "breathe",
                                            style: {
                                                width: 6,
                                                height: 6,
                                                borderRadius: '50%',
                                                background: 'var(--purple)',
                                                display: 'inline-block'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                            lineNumber: 80,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "mono",
                                            style: {
                                                fontSize: 11,
                                                color: 'var(--purple)',
                                                fontWeight: 600
                                            },
                                            children: "XGBoost R² = 0.966"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                            lineNumber: 81,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                    lineNumber: 77,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, selectedYear, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                            lineNumber: 70,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 69,
                        columnNumber: 9
                    }, this),
                    mode === 'historical' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "range",
                                min: min,
                                max: max,
                                value: selectedYear,
                                onChange: (e)=>set(+e.target.value),
                                className: "slider-cyan",
                                style: {
                                    '--pct': `${pct}%`
                                }
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 90,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginTop: 8
                                },
                                children: years.map((y)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>set(y),
                                        style: {
                                            background: 'none',
                                            border: 'none',
                                            cursor: 'pointer',
                                            fontSize: 11,
                                            fontWeight: 700,
                                            fontFamily: 'monospace',
                                            color: selectedYear === y ? 'var(--cyan)' : 'var(--text-3)',
                                            transition: 'color .15s'
                                        },
                                        children: y
                                    }, y, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 96,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 94,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 89,
                        columnNumber: 11
                    }, this),
                    mode === 'historical' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "divider",
                                style: {
                                    marginBottom: 12
                                }
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 110,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setIsPlaying(!isPlaying),
                                        style: {
                                            width: 40,
                                            height: 40,
                                            borderRadius: 10,
                                            border: '1px solid',
                                            borderColor: isPlaying ? 'var(--cyan-a40)' : 'var(--cyan-a20)',
                                            background: isPlaying ? 'var(--cyan-a10)' : 'rgba(0,229,255,0.06)',
                                            color: 'var(--cyan)',
                                            cursor: 'pointer',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: isPlaying ? '0 0 16px rgba(0,229,255,0.2)' : 'none',
                                            transition: 'all .2s'
                                        },
                                        children: isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "12",
                                            height: "12",
                                            fill: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                    x: "6",
                                                    y: "4",
                                                    width: "4",
                                                    height: "16",
                                                    rx: "1"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 89
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                                                    x: "14",
                                                    y: "4",
                                                    width: "4",
                                                    height: "16",
                                                    rx: "1"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                                    lineNumber: 121,
                                                    columnNumber: 137
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                            lineNumber: 121,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                            width: "12",
                                            height: "12",
                                            fill: "currentColor",
                                            viewBox: "0 0 24 24",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                                d: "M8 5v14l11-7z"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                                lineNumber: 122,
                                                columnNumber: 89
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                            lineNumber: 122,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 112,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: 4
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label",
                                                style: {
                                                    fontSize: 10,
                                                    alignSelf: 'center',
                                                    marginRight: 4
                                                },
                                                children: "Speed"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                                lineNumber: 126,
                                                columnNumber: 17
                                            }, this),
                                            [
                                                0.5,
                                                1,
                                                2
                                            ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>setPlaySpeed(s),
                                                    style: {
                                                        padding: '5px 10px',
                                                        borderRadius: 6,
                                                        border: '1px solid',
                                                        borderColor: playSpeed === s ? 'var(--cyan-a40)' : 'var(--border)',
                                                        background: playSpeed === s ? 'var(--cyan-a10)' : 'rgba(0,0,0,0.3)',
                                                        color: playSpeed === s ? 'var(--cyan)' : 'var(--text-3)',
                                                        fontSize: 11,
                                                        fontWeight: 700,
                                                        fontFamily: 'monospace',
                                                        cursor: 'pointer',
                                                        transition: 'all .15s'
                                                    },
                                                    children: [
                                                        s,
                                                        "×"
                                                    ]
                                                }, s, true, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                                    lineNumber: 128,
                                                    columnNumber: 19
                                                }, this))
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 125,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 111,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 109,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 8
                        },
                        children: [
                            {
                                label: 'Mode',
                                value: mode === 'historical' ? 'Historical' : 'Forecast',
                                color: mode === 'historical' ? 'var(--cyan)' : 'var(--purple)'
                            },
                            {
                                label: 'Range',
                                value: mode === 'historical' ? '2019 – 2023' : '2024',
                                color: 'var(--green)'
                            }
                        ].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "card",
                                style: {
                                    padding: '10px 12px',
                                    textAlign: 'center'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "label",
                                        style: {
                                            fontSize: 9,
                                            marginBottom: 4
                                        },
                                        children: d.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 149,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mono",
                                        style: {
                                            fontSize: 12,
                                            fontWeight: 700,
                                            color: d.color
                                        },
                                        children: d.value
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, d.label, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                                lineNumber: 148,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                        lineNumber: 143,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
                lineNumber: 48,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/utils/dataProcessor.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DataProcessor",
    ()=>DataProcessor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$papaparse$2f$papaparse$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/papaparse/papaparse.js [app-ssr] (ecmascript)");
;
class DataProcessor {
    static parseCSV(csvText) {
        const result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$papaparse$2f$papaparse$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].parse(csvText, {
            header: true,
            skipEmptyLines: true,
            transformHeader: (header)=>header.trim(),
            transform: (value, field)=>{
                if (field === 'AOD' || field === 'NDVI' || field === 'OSI' || field === 'Temp' || field === 'Year' || field === 'Predicted_OSI_2024') {
                    return parseFloat(value) || 0;
                }
                return value;
            }
        });
        return result.data;
    }
    static parseGeoJSON(geoString) {
        try {
            const geoData = JSON.parse(geoString.replace(/""/g, '"'));
            return geoData;
        } catch (error) {
            console.error('Error parsing GeoJSON:', error);
            return {
                type: 'Polygon',
                coordinates: [
                    [
                        [
                            0,
                            0
                        ],
                        [
                            0,
                            0
                        ],
                        [
                            0,
                            0
                        ],
                        [
                            0,
                            0
                        ],
                        [
                            0,
                            0
                        ]
                    ]
                ]
            };
        }
    }
    static convertToGeoJSON(data) {
        const features = data.map((row)=>({
                type: 'Feature',
                geometry: this.parseGeoJSON(row['.geo']),
                properties: row
            }));
        return {
            type: 'FeatureCollection',
            features
        };
    }
    static groupByYear(data) {
        const yearlyData = {};
        data.forEach((row)=>{
            const year = row.Year;
            if (!yearlyData[year]) {
                yearlyData[year] = {
                    type: 'FeatureCollection',
                    features: []
                };
            }
            yearlyData[year].features.push({
                type: 'Feature',
                geometry: this.parseGeoJSON(row['.geo']),
                properties: row
            });
        });
        return yearlyData;
    }
    static getOSIColor(value) {
        if (value < 700) return '#22c55e'; // Green
        if (value < 750) return '#eab308'; // Yellow  
        if (value < 800) return '#f97316'; // Orange
        return '#ef4444'; // Red
    }
    static getRiskLevel(value) {
        if (value < 700) return 'Low';
        if (value < 750) return 'Moderate';
        if (value < 800) return 'High';
        return 'Critical';
    }
    static calculateAnalytics(data, selectedYear, previousYearData) {
        const features = data.features;
        const osiValues = features.map((f)=>f.properties.OSI);
        const averageOSI = osiValues.reduce((sum, val)=>sum + val, 0) / osiValues.length;
        const criticalZones = features.filter((f)=>f.properties.OSI >= 800).length;
        const highRiskZones = features.filter((f)=>f.properties.OSI >= 750 && f.properties.OSI < 800).length;
        let yearOverYearChange = 0;
        if (previousYearData) {
            const prevAverage = previousYearData.features.reduce((sum, f)=>sum + f.properties.OSI, 0) / previousYearData.features.length;
            yearOverYearChange = (averageOSI - prevAverage) / prevAverage * 100;
        }
        const oxygenDeficitIndex = (averageOSI - 650) / 150; // Normalized index
        const suggestedPlantationIncrease = Math.max(0, criticalZones * 0.1); // Hectares per critical zone
        return {
            averageOSI: Math.round(averageOSI * 100) / 100,
            criticalZones,
            highRiskZones,
            yearOverYearChange: Math.round(yearOverYearChange * 100) / 100,
            oxygenDeficitIndex: Math.round(oxygenDeficitIndex * 100) / 100,
            suggestedPlantationIncrease: Math.round(suggestedPlantationIncrease * 100) / 100
        };
    }
    static convertZonesToGeoJSON(zones) {
        console.log('🔄 Converting zones to GeoJSON...', zones.length, 'zones');
        const features = zones.map((zone, index)=>{
            // Create a simple square polygon for each zone (1km x 1km)
            // Using Delhi coordinates as base (28.6139° N, 77.2090° E)
            const baseLat = 28.6139 + index % 5 * 0.01; // Spread zones around
            const baseLng = 77.2090 + Math.floor(index / 5) * 0.01;
            const gridData = {
                'system:index': zone.id,
                AOD: zone.aod,
                NDVI: zone.ndvi,
                OSI: zone.osi,
                Risk_Level: zone.riskLevel,
                Temp: zone.temperature,
                Year: 2023,
                '.geo': JSON.stringify({
                    type: 'Polygon',
                    coordinates: [
                        [
                            [
                                baseLng,
                                baseLat
                            ],
                            [
                                baseLng + 0.01,
                                baseLat
                            ],
                            [
                                baseLng + 0.01,
                                baseLat + 0.01
                            ],
                            [
                                baseLng,
                                baseLat + 0.01
                            ],
                            [
                                baseLng,
                                baseLat
                            ]
                        ]
                    ]
                }),
                Predicted_OSI_2024: zone.predictedOsi,
                Risk_2024: zone.riskLevel
            };
            console.log(`📍 Processing zone ${index}:`, zone.id, 'OSI:', zone.osi);
            return {
                type: 'Feature',
                geometry: this.parseGeoJSON(gridData['.geo']),
                properties: gridData
            };
        });
        const result = {
            type: 'FeatureCollection',
            features
        };
        console.log('✅ GeoJSON conversion complete:', result.features.length, 'features');
        return result;
    }
    static filterByBounds(data, bounds) {
        const filteredFeatures = data.features.filter((feature)=>{
            const coords = feature.geometry.coordinates[0];
            return coords.some(([lng, lat])=>lat <= bounds.north && lat >= bounds.south && lng <= bounds.east && lng >= bounds.west);
        });
        return {
            type: 'FeatureCollection',
            features: filteredFeatures
        };
    }
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/mapbox-gl/dist/mapbox-gl.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/utils/dataProcessor.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].accessToken = 'no-token';
const HIGHLIGHT_LAYERS = [
    'highlight-pulse-layer',
    'highlight-layer'
];
const DATA_LAYERS = [
    'osi-layer',
    'aod-layer',
    'ndvi-layer',
    'temp-layer'
];
const Map2D = ({ data, selectedYear, mode })=>{
    const mapContainer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const map = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [mapLoaded, setMapLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { showOSI, showAOD, showNDVI, showTemp, selectedFeature, selectedPlantationLocation, setSelectedFeature, setMapViewState } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    // Safe layer/source removal helper
    const safeRemoveLayers = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((mapInstance, layerIds, sourceId)=>{
        layerIds.forEach((id)=>{
            try {
                if (mapInstance.getLayer(id)) mapInstance.removeLayer(id);
            } catch (e) {}
        });
        if (sourceId) {
            try {
                if (mapInstance.getSource(sourceId)) mapInstance.removeSource(sourceId);
            } catch (e) {}
        }
    }, []);
    // Initialize map
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!mapContainer.current || map.current) return;
        map.current = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$mapbox$2d$gl$2f$dist$2f$mapbox$2d$gl$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Map({
            container: mapContainer.current,
            style: {
                version: 8,
                sources: {
                    'osm-tiles': {
                        type: 'raster',
                        tiles: [
                            'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
                        ],
                        tileSize: 256,
                        attribution: '© OpenStreetMap contributors'
                    }
                },
                layers: [
                    {
                        id: 'osm-layer',
                        type: 'raster',
                        source: 'osm-tiles',
                        minzoom: 0,
                        maxzoom: 19
                    }
                ]
            },
            center: [
                77.2090,
                28.6139
            ],
            zoom: 10,
            pitch: 0,
            bearing: 0,
            antialias: true
        });
        map.current.on('load', ()=>setMapLoaded(true));
        map.current.on('move', ()=>{
            if (map.current) {
                setMapViewState({
                    longitude: map.current.getCenter().lng,
                    latitude: map.current.getCenter().lat,
                    zoom: map.current.getZoom(),
                    pitch: map.current.getPitch(),
                    bearing: map.current.getBearing()
                });
            }
        });
        return ()=>{
            if (map.current) {
                map.current.remove();
                map.current = null;
            }
        };
    }, [
        setMapViewState
    ]);
    // Update data layers
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!map.current || !mapLoaded || !data) return;
        const m = map.current;
        // Clear existing layers and source
        safeRemoveLayers(m, DATA_LAYERS, 'data-source');
        m.addSource('data-source', {
            type: 'geojson',
            data
        });
        const osiProp = mode === 'forecast' ? 'Predicted_OSI_2024' : 'OSI';
        if (showOSI) {
            m.addLayer({
                id: 'osi-layer',
                type: 'fill',
                source: 'data-source',
                paint: {
                    'fill-color': [
                        'case',
                        [
                            '<',
                            [
                                'get',
                                osiProp
                            ],
                            700
                        ],
                        '#22c55e',
                        [
                            '<',
                            [
                                'get',
                                osiProp
                            ],
                            750
                        ],
                        '#eab308',
                        [
                            '<',
                            [
                                'get',
                                osiProp
                            ],
                            800
                        ],
                        '#f97316',
                        '#ef4444'
                    ],
                    'fill-opacity': 0.7,
                    'fill-outline-color': 'rgba(0,0,0,0.2)'
                }
            });
        }
        if (showAOD) {
            m.addLayer({
                id: 'aod-layer',
                type: 'fill',
                source: 'data-source',
                paint: {
                    'fill-color': [
                        'case',
                        [
                            '<',
                            [
                                'get',
                                'AOD'
                            ],
                            750
                        ],
                        '#3b82f6',
                        [
                            '<',
                            [
                                'get',
                                'AOD'
                            ],
                            800
                        ],
                        '#8b5cf6',
                        '#ec4899'
                    ],
                    'fill-opacity': 0.6,
                    'fill-outline-color': 'rgba(0,0,0,0.2)'
                }
            });
        }
        if (showNDVI) {
            m.addLayer({
                id: 'ndvi-layer',
                type: 'fill',
                source: 'data-source',
                paint: {
                    'fill-color': [
                        'case',
                        [
                            '<',
                            [
                                'get',
                                'NDVI'
                            ],
                            0.2
                        ],
                        '#f59e0b',
                        [
                            '<',
                            [
                                'get',
                                'NDVI'
                            ],
                            0.3
                        ],
                        '#84cc16',
                        '#10b981'
                    ],
                    'fill-opacity': 0.6,
                    'fill-outline-color': 'rgba(0,0,0,0.2)'
                }
            });
        }
        if (showTemp) {
            m.addLayer({
                id: 'temp-layer',
                type: 'fill',
                source: 'data-source',
                paint: {
                    'fill-color': [
                        'case',
                        [
                            '<',
                            [
                                'get',
                                'Temp'
                            ],
                            28
                        ],
                        '#06b6d4',
                        [
                            '<',
                            [
                                'get',
                                'Temp'
                            ],
                            30
                        ],
                        '#f59e0b',
                        '#ef4444'
                    ],
                    'fill-opacity': 0.6,
                    'fill-outline-color': 'rgba(0,0,0,0.2)'
                }
            });
        }
        // Click handler
        const onClick = (e)=>{
            const activeLayers = DATA_LAYERS.filter((id)=>m.getLayer(id));
            const features = m.queryRenderedFeatures(e.point, {
                layers: activeLayers
            });
            if (features.length > 0) setSelectedFeature(features[0]);
        };
        const onMove = (e)=>{
            const activeLayers = DATA_LAYERS.filter((id)=>m.getLayer(id));
            const features = m.queryRenderedFeatures(e.point, {
                layers: activeLayers
            });
            m.getCanvas().style.cursor = features.length > 0 ? 'pointer' : '';
        };
        m.on('click', onClick);
        m.on('mousemove', onMove);
        return ()=>{
            m.off('click', onClick);
            m.off('mousemove', onMove);
        };
    }, [
        data,
        mapLoaded,
        showOSI,
        showAOD,
        showNDVI,
        showTemp,
        mode,
        setSelectedFeature,
        safeRemoveLayers
    ]);
    // Plantation location highlighting — fixed to remove ALL layers before source
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!map.current || !mapLoaded) return;
        const m = map.current;
        // Always clean up ALL highlight layers first, then source
        safeRemoveLayers(m, HIGHLIGHT_LAYERS, 'highlight-source');
        if (!selectedPlantationLocation?.coordinates) return;
        const coords = selectedPlantationLocation.coordinates;
        if (!Array.isArray(coords) || coords.length < 2) return;
        try {
            m.addSource('highlight-source', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: [
                        {
                            type: 'Feature',
                            geometry: {
                                type: 'Point',
                                coordinates: coords
                            },
                            properties: {
                                priority: selectedPlantationLocation.priority || 'medium'
                            }
                        }
                    ]
                }
            });
            // Outer pulse ring
            m.addLayer({
                id: 'highlight-pulse-layer',
                type: 'circle',
                source: 'highlight-source',
                paint: {
                    'circle-radius': 28,
                    'circle-color': '#10b981',
                    'circle-opacity': 0.2,
                    'circle-stroke-width': 1,
                    'circle-stroke-color': '#10b981',
                    'circle-stroke-opacity': 0.4
                }
            });
            // Inner marker
            m.addLayer({
                id: 'highlight-layer',
                type: 'circle',
                source: 'highlight-source',
                paint: {
                    'circle-radius': 14,
                    'circle-color': '#10b981',
                    'circle-opacity': 0.7,
                    'circle-stroke-width': 2,
                    'circle-stroke-color': '#ffffff',
                    'circle-stroke-opacity': 0.9
                }
            });
            m.flyTo({
                center: coords,
                zoom: 13.5,
                speed: 1.2,
                curve: 1.3,
                easing: (t)=>t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
            });
        } catch (e) {
            console.warn('Highlight layer error:', e);
        }
    }, [
        selectedPlantationLocation,
        mapLoaded,
        safeRemoveLayers
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full h-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: mapContainer,
                className: "w-full h-full rounded-xl overflow-hidden"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                lineNumber: 239,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-3 left-3 bg-[#0f172a]/90 backdrop-blur-xl border border-white/[0.06] rounded-lg p-2.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                        className: "text-gray-300 font-bold text-[10px] uppercase tracking-wider mb-1.5",
                        children: "Risk Classification"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 243,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1",
                        children: [
                            {
                                color: '#22c55e',
                                label: 'Minimal Risk',
                                range: 'OSI < 700'
                            },
                            {
                                color: '#eab308',
                                label: 'Elevated Risk',
                                range: 'OSI 700-749'
                            },
                            {
                                color: '#f97316',
                                label: 'High Risk',
                                range: 'OSI 750-799'
                            },
                            {
                                color: '#ef4444',
                                label: 'Critical',
                                range: 'OSI ≥ 800'
                            }
                        ].map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center space-x-1.5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "w-2.5 h-2.5 rounded-sm shrink-0",
                                        style: {
                                            backgroundColor: item.color
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 252,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400 text-[9px]",
                                        children: item.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 253,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-600 text-[8px] ml-auto",
                                        children: item.range
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 254,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, item.label, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                lineNumber: 251,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 244,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                lineNumber: 242,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-3 right-3 bg-[#0f172a]/90 backdrop-blur-xl border border-white/[0.06] rounded-lg px-3 py-1.5",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-white font-bold text-sm",
                        children: selectedYear
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 262,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "ml-1.5 text-[9px] text-purple-400 font-medium",
                        children: "AI Predicted"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 263,
                        columnNumber: 33
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                lineNumber: 261,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            selectedFeature && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-3 left-3 bg-[#0f172a]/95 backdrop-blur-xl border border-white/[0.06] rounded-lg p-3 max-w-xs",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center mb-2",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-gray-200 font-bold text-[11px]",
                                children: "📍 Grid Inspector"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                lineNumber: 270,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSelectedFeature(null),
                                className: "text-gray-500 hover:text-white transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-3.5 h-3.5",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M6 18L18 6M6 6l12 12"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 273,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                    lineNumber: 272,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                lineNumber: 271,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 269,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-1 text-[10px]",
                        children: [
                            [
                                {
                                    label: 'Year',
                                    value: selectedFeature.properties.Year
                                },
                                {
                                    label: 'Aerosol (AOD)',
                                    value: selectedFeature.properties.AOD?.toFixed(1)
                                },
                                {
                                    label: 'Vegetation (NDVI)',
                                    value: selectedFeature.properties.NDVI?.toFixed(4)
                                },
                                {
                                    label: 'Temperature',
                                    value: `${selectedFeature.properties.Temp?.toFixed(1)}°C`
                                },
                                {
                                    label: 'Stress Index (OSI)',
                                    value: selectedFeature.properties.OSI?.toFixed(1)
                                }
                            ].map((row)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-gray-500",
                                            children: row.label
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                            lineNumber: 286,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0)),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white font-medium",
                                            children: row.value
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                            lineNumber: 287,
                                            columnNumber: 17
                                        }, ("TURBOPACK compile-time value", void 0))
                                    ]
                                }, row.label, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                    lineNumber: 285,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))),
                            mode === 'forecast' && selectedFeature.properties.Predicted_OSI_2024 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-500",
                                        children: "Predicted OSI"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 291,
                                        columnNumber: 53
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-purple-400 font-medium",
                                        children: selectedFeature.properties.Predicted_OSI_2024.toFixed(1)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 291,
                                        columnNumber: 105
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                lineNumber: 291,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between pt-1 border-t border-white/[0.04]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-500",
                                        children: "Risk Level"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 294,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `font-bold ${selectedFeature.properties.OSI < 700 ? 'text-green-400' : selectedFeature.properties.OSI < 750 ? 'text-yellow-400' : selectedFeature.properties.OSI < 800 ? 'text-orange-400' : 'text-red-400'}`,
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataProcessor"].getRiskLevel(selectedFeature.properties.OSI)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                        lineNumber: 295,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                                lineNumber: 293,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                        lineNumber: 277,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
                lineNumber: 268,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx",
        lineNumber: 238,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Map2D;
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ion$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Ion$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Ion.js [app-ssr] (ecmascript) <export default as Ion>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Color.js [app-ssr] (ecmascript) <export default as Color>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$widgets$2f$Source$2f$Viewer$2f$Viewer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Viewer$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/widgets/Source/Viewer/Viewer.js [app-ssr] (ecmascript) <export default as Viewer>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$OpenStreetMapImageryProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__OpenStreetMapImageryProvider$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Scene/OpenStreetMapImageryProvider.js [app-ssr] (ecmascript) <export default as OpenStreetMapImageryProvider>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$SkyBox$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SkyBox$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Scene/SkyBox.js [app-ssr] (ecmascript) <export default as SkyBox>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian3$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian3.js [app-ssr] (ecmascript) <export default as Cartesian3>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ScreenSpaceEventHandler$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScreenSpaceEventHandler$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ScreenSpaceEventHandler.js [app-ssr] (ecmascript) <export default as ScreenSpaceEventHandler>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ScreenSpaceEventType$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScreenSpaceEventType$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ScreenSpaceEventType.js [app-ssr] (ecmascript) <export default as ScreenSpaceEventType>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__defined$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/defined.js [app-ssr] (ecmascript) <export default as defined>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$JulianDate$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__JulianDate$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/JulianDate.js [app-ssr] (ecmascript) <export default as JulianDate>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$GeoJsonDataSource$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GeoJsonDataSource$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/DataSources/GeoJsonDataSource.js [app-ssr] (ecmascript) <export default as GeoJsonDataSource>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$ColorMaterialProperty$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ColorMaterialProperty$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/DataSources/ColorMaterialProperty.js [app-ssr] (ecmascript) <export default as ColorMaterialProperty>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$ConstantProperty$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ConstantProperty$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/DataSources/ConstantProperty.js [app-ssr] (ecmascript) <export default as ConstantProperty>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$HeightReference$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeightReference$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Scene/HeightReference.js [app-ssr] (ecmascript) <export default as HeightReference>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$LabelStyle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LabelStyle$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Scene/LabelStyle.js [app-ssr] (ecmascript) <export default as LabelStyle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$VerticalOrigin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__VerticalOrigin$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Scene/VerticalOrigin.js [app-ssr] (ecmascript) <export default as VerticalOrigin>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian2$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian2.js [app-ssr] (ecmascript) <export default as Cartesian2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EasingFunction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EasingFunction$3e$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EasingFunction.js [app-ssr] (ecmascript) <export default as EasingFunction>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
'use client';
;
// Suppress TS error for global window object mutation
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
;
;
;
;
// Set your Cesium ion access token
__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ion$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Ion$3e$__["Ion"].defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI3NjE4MmYzOC1mNjY4LTQ5MzEtYjBjMy0xY2FlNjQxN2MwYjAiLCJpZCI6MTA2MzQsInNjb3BlcyI6WyJhc3IiLCJnYyJdLCJpYXQiOjE1NTgxMTcwNDJ9.q4c_Z-6lMP_28aXxc8tqPqIPRLaA-6JXfm4WTw7tBQ'; // Demo token
const Map3D = ({ data, selectedYear, mode })=>{
    const cesiumContainer = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const viewerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const dataSourceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [cesiumLoaded, setCesiumLoaded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { selectedFeature, setSelectedFeature, selectedPlantationLocation } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const getOSIColor = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((value)=>{
        if (value < 700) return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].GREEN;
        if (value < 750) return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].YELLOW;
        if (value < 800) return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].ORANGE;
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].RED;
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!cesiumContainer.current || viewerRef.current) return;
        const viewer = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$widgets$2f$Source$2f$Viewer$2f$Viewer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Viewer$3e$__["Viewer"](cesiumContainer.current, {
            timeline: false,
            animation: false,
            infoBox: false,
            selectionIndicator: false,
            homeButton: false,
            sceneModePicker: false,
            navigationHelpButton: false,
            baseLayerPicker: false,
            geocoder: false,
            fullscreenButton: false,
            vrButton: false,
            baseLayer: false
        });
        // Suppress TS error for addImageryProvider
        try {
            viewer.imageryLayers.addImageryProvider(new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$OpenStreetMapImageryProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__OpenStreetMapImageryProvider$3e$__["OpenStreetMapImageryProvider"]({
                url: 'https://a.tile.openstreetmap.org/'
            }));
        } catch (e) {
            console.warn('Could not add imagery provider', e);
        }
        // Futuristic space styling
        viewer.scene.skyBox = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$SkyBox$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__SkyBox$3e$__["SkyBox"]({
            sources: {
                positiveX: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_px.jpg',
                negativeX: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_mx.jpg',
                positiveY: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_py.jpg',
                negativeY: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_my.jpg',
                positiveZ: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_pz.jpg',
                negativeZ: '/cesium/Assets/Textures/SkyBox/tycho2t3_80_mz.jpg'
            }
        });
        // Add futuristic tint and lighting
        viewer.scene.globe.baseColor = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].fromCssColorString('#020617'); // dark background
        viewer.scene.globe.enableLighting = true;
        viewer.scene.globe.atmosphereHueShift = -0.8;
        viewer.scene.globe.atmosphereSaturationShift = 0.5;
        viewer.scene.globe.atmosphereBrightnessShift = -0.5;
        // Set initial view to Delhi
        viewer.camera.flyTo({
            destination: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian3$3e$__["Cartesian3"].fromDegrees(77.2090, 28.6139, 50000),
            duration: 2.0
        });
        viewerRef.current = viewer;
        setCesiumLoaded(true);
        // Add click handler for feature selection
        const handler = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ScreenSpaceEventHandler$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScreenSpaceEventHandler$3e$__["ScreenSpaceEventHandler"](viewer.scene.canvas);
        handler.setInputAction((click)=>{
            const pickedObject = viewer.scene.pick(click.position);
            if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__defined$3e$__["defined"](pickedObject) && pickedObject.id) {
                const entity = pickedObject.id;
                if (entity.properties) {
                    const properties = entity.properties.getValue(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$JulianDate$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__JulianDate$3e$__["JulianDate"].now());
                    setSelectedFeature({
                        properties: properties,
                        geometry: {
                            type: 'Polygon',
                            coordinates: []
                        }
                    });
                }
            }
        }, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ScreenSpaceEventType$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ScreenSpaceEventType$3e$__["ScreenSpaceEventType"].LEFT_CLICK);
        return ()=>{
            handler.destroy();
            viewer.destroy();
            viewerRef.current = null;
        };
    }, [
        setSelectedFeature
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!viewerRef.current || !cesiumLoaded || !data) return;
        const viewer = viewerRef.current;
        // Remove existing data source
        if (dataSourceRef.current) {
            viewer.dataSources.remove(dataSourceRef.current);
        }
        // Load new GeoJSON data
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$GeoJsonDataSource$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GeoJsonDataSource$3e$__["GeoJsonDataSource"].load(data, {
            stroke: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].BLACK,
            strokeWidth: 0.5,
            fill: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].WHITE.withAlpha(0.7),
            clampToGround: true
        }).then((dataSource)=>{
            dataSourceRef.current = dataSource;
            viewer.dataSources.add(dataSource);
            // Style entities based on OSI values
            const entities = dataSource.entities.values;
            entities.forEach((entity)=>{
                if (entity.properties) {
                    const properties = entity.properties.getValue(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$JulianDate$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__JulianDate$3e$__["JulianDate"].now());
                    const osiValue = mode === 'forecast' ? properties.Predicted_OSI_2024 : properties.OSI;
                    if (osiValue && entity.polygon) {
                        const color = getOSIColor(osiValue);
                        entity.polygon.material = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$ColorMaterialProperty$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ColorMaterialProperty$3e$__["ColorMaterialProperty"](color.withAlpha(0.8));
                        entity.polygon.extrudedHeight = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$DataSources$2f$ConstantProperty$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ConstantProperty$3e$__["ConstantProperty"](100); // Add some height for 3D effect
                    }
                }
            });
            // Fly to the data extent
            viewer.flyTo(dataSource, {
                duration: 1.5
            });
        });
    }, [
        data,
        cesiumLoaded,
        mode,
        getOSIColor
    ]);
    // Handle plantation location highlighting in 3D
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!viewerRef.current || !cesiumLoaded || !selectedPlantationLocation) return;
        const viewer = viewerRef.current;
        // Remove existing highlight entities
        const highlightEntities = viewer.entities.values.filter((entity)=>entity.id && entity.id.toString().startsWith('highlight-'));
        highlightEntities.forEach((entity)=>viewer.entities.remove(entity));
        // Create highlight entity for selected plantation location
        const highlightEntity = viewer.entities.add({
            id: `highlight-${selectedPlantationLocation.id}`,
            position: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian3$3e$__["Cartesian3"].fromDegrees(selectedPlantationLocation.coordinates[0], selectedPlantationLocation.coordinates[1], 100),
            point: {
                pixelSize: 20,
                color: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].LIME,
                outlineColor: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].WHITE,
                outlineWidth: 3,
                heightReference: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$HeightReference$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeightReference$3e$__["HeightReference"].RELATIVE_TO_GROUND
            },
            label: {
                text: `Planting Zone\nPriority: ${selectedPlantationLocation.priority.toUpperCase()}`,
                font: '14pt sans-serif',
                fillColor: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].WHITE,
                outlineColor: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Color$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Color$3e$__["Color"].BLACK,
                outlineWidth: 2,
                style: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$LabelStyle$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__LabelStyle$3e$__["LabelStyle"].FILL_AND_OUTLINE,
                verticalOrigin: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$VerticalOrigin$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__VerticalOrigin$3e$__["VerticalOrigin"].BOTTOM,
                pixelOffset: new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian2$3e$__["Cartesian2"](0, -30),
                heightReference: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Scene$2f$HeightReference$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__HeightReference$3e$__["HeightReference"].RELATIVE_TO_GROUND
            }
        });
        // Fly to the selected location
        viewer.camera.flyTo({
            destination: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian3$3e$__["Cartesian3"].fromDegrees(selectedPlantationLocation.coordinates[0], selectedPlantationLocation.coordinates[1], 2000),
            duration: 2.0,
            easingFunction: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EasingFunction$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__EasingFunction$3e$__["EasingFunction"].LINEAR_NONE
        });
    }, [
        selectedPlantationLocation,
        cesiumLoaded
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative w-full h-full",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: cesiumContainer,
                className: "w-full h-full rounded-2xl overflow-hidden"
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                lineNumber: 216,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-4 right-4 bg-gray-900/90 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col space-y-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                if (viewerRef.current) {
                                    viewerRef.current.camera.flyTo({
                                        destination: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cartesian3$3e$__["Cartesian3"].fromDegrees(77.2090, 28.6139, 50000),
                                        duration: 2.0
                                    });
                                }
                            },
                            className: "px-3 py-2 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg text-sm transition-colors",
                            children: "Reset View"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                            lineNumber: 221,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                if (viewerRef.current) {
                                    viewerRef.current.scene.globe.enableLighting = !viewerRef.current.scene.globe.enableLighting;
                                }
                            },
                            className: "px-3 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors",
                            children: "Toggle Lighting"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                            lineNumber: 234,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                    lineNumber: 220,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                lineNumber: 219,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-4 left-4 bg-gray-900/90 backdrop-blur-xl border border-cyan-500/20 rounded-xl px-4 py-2",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-white font-bold text-lg",
                    children: [
                        selectedYear,
                        mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "ml-2 text-xs text-purple-400 font-normal",
                            children: "AI"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                            lineNumber: 252,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                    lineNumber: 249,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                lineNumber: 248,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            selectedFeature && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-4 left-4 bg-gray-900/95 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-4 max-w-sm",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-start mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                className: "text-cyan-400 font-semibold",
                                children: "Grid Details"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 261,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSelectedFeature(null),
                                className: "text-gray-400 hover:text-white transition-colors",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    className: "w-4 h-4",
                                    fill: "none",
                                    stroke: "currentColor",
                                    viewBox: "0 0 24 24",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        strokeLinecap: "round",
                                        strokeLinejoin: "round",
                                        strokeWidth: 2,
                                        d: "M6 18L18 6M6 6l12 12"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 267,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                    lineNumber: 266,
                                    columnNumber: 15
                                }, ("TURBOPACK compile-time value", void 0))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 262,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                        lineNumber: 260,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0)),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-2 text-sm",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "Year:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 274,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-medium",
                                        children: selectedFeature.properties.Year
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 275,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 273,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "AOD:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 278,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-medium",
                                        children: selectedFeature.properties.AOD?.toFixed(2)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 279,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 277,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "NDVI:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 282,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-medium",
                                        children: selectedFeature.properties.NDVI?.toFixed(3)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 283,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 281,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "Temperature:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 286,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-medium",
                                        children: [
                                            selectedFeature.properties.Temp?.toFixed(1),
                                            "°C"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 287,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 285,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "OSI:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 290,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-white font-medium",
                                        children: selectedFeature.properties.OSI?.toFixed(2)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 291,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 289,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0)),
                            mode === 'forecast' && selectedFeature.properties.Predicted_OSI_2024 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "Predicted OSI:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 295,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-purple-400 font-medium",
                                        children: selectedFeature.properties.Predicted_OSI_2024.toFixed(2)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 296,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 294,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-gray-400",
                                        children: "Risk Level:"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 300,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: `font-medium ${selectedFeature.properties.OSI < 700 ? 'text-green-400' : selectedFeature.properties.OSI < 750 ? 'text-yellow-400' : selectedFeature.properties.OSI < 800 ? 'text-orange-400' : 'text-red-400'}`,
                                        children: selectedFeature.properties.OSI < 700 ? 'Low' : selectedFeature.properties.OSI < 750 ? 'Moderate' : selectedFeature.properties.OSI < 800 ? 'High' : 'Critical'
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                        lineNumber: 301,
                                        columnNumber: 15
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                lineNumber: 299,
                                columnNumber: 13
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                        lineNumber: 272,
                        columnNumber: 11
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                lineNumber: 259,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0)),
            !cesiumLoaded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center bg-gray-900/90 rounded-2xl",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center justify-center space-x-2 mb-4",
                            children: [
                                0,
                                1,
                                2
                            ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "w-3 h-3 bg-cyan-400 rounded-full animate-pulse",
                                    style: {
                                        animationDelay: `${i * 0.2}s`
                                    }
                                }, i, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                                    lineNumber: 322,
                                    columnNumber: 17
                                }, ("TURBOPACK compile-time value", void 0)))
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                            lineNumber: 320,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "text-cyan-400",
                            children: "Loading 3D Globe..."
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                            lineNumber: 329,
                            columnNumber: 13
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                    lineNumber: 319,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
                lineNumber: 318,
                columnNumber: 9
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx",
        lineNumber: 215,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
const __TURBOPACK__default__export__ = Map3D;
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>AnalyticsPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/chart/PieChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/polar/Pie.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/utils/dataProcessor.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
const TT = ({ active, payload, label })=>{
    if (!active || !payload?.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            background: 'rgba(8,13,24,0.97)',
            border: '1px solid rgba(0,229,255,0.2)',
            borderRadius: 10,
            padding: '10px 14px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    marginBottom: 4
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                lineNumber: 14,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            payload.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        fontSize: 12,
                        fontFamily: 'monospace',
                        color: e.fill || e.color
                    },
                    children: [
                        e.name,
                        ": ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: typeof e.value === 'number' ? e.value.toFixed(2) : e.value
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                            lineNumber: 17,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, i, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
function AnalyticsPanel({ data, selectedYear, previousYearData, mode }) {
    const analytics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataProcessor"].calculateAnalytics(data, selectedYear, previousYearData), [
        data,
        selectedYear,
        previousYearData
    ]);
    const risk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const f = data.features;
        const total = f.length || 1;
        const items = [
            {
                name: 'Low',
                value: f.filter((x)=>x.properties.OSI < 700).length,
                color: '#00f59d'
            },
            {
                name: 'Moderate',
                value: f.filter((x)=>x.properties.OSI >= 700 && x.properties.OSI < 750).length,
                color: '#ffc107'
            },
            {
                name: 'High',
                value: f.filter((x)=>x.properties.OSI >= 750 && x.properties.OSI < 800).length,
                color: '#ff9100'
            },
            {
                name: 'Critical',
                value: f.filter((x)=>x.properties.OSI >= 800).length,
                color: '#ff5983'
            }
        ];
        return items.map((i)=>({
                ...i,
                pct: Math.round(i.value / total * 100)
            }));
    }, [
        data
    ]);
    const features = [
        {
            name: 'AOD',
            pct: 42,
            color: '#448aff',
            desc: 'Aerosol pollution'
        },
        {
            name: 'NDVI',
            pct: 28,
            color: '#00f59d',
            desc: 'Vegetation cover'
        },
        {
            name: 'Temp',
            pct: 18,
            color: '#ffc107',
            desc: 'Surface heat'
        },
        {
            name: 'Year',
            pct: 12,
            color: '#b388ff',
            desc: 'Temporal trend'
        }
    ];
    const kpis = [
        {
            label: 'Avg OSI',
            value: String(analytics.averageOSI),
            color: 'var(--cyan)',
            sub: analytics.yearOverYearChange !== 0 ? `${analytics.yearOverYearChange > 0 ? '▲' : '▼'} ${Math.abs(analytics.yearOverYearChange)}% YoY` : 'Stable',
            subColor: analytics.yearOverYearChange > 0 ? 'var(--red)' : 'var(--green)'
        },
        {
            label: 'Critical Zones',
            value: String(analytics.criticalZones),
            color: 'var(--red)',
            sub: `High risk: ${analytics.highRiskZones}`,
            subColor: 'var(--amber)'
        },
        {
            label: 'O₂ Deficit',
            value: String(analytics.oxygenDeficitIndex),
            color: 'var(--blue)',
            sub: 'Normalized index',
            subColor: 'var(--text-3)'
        },
        {
            label: 'Plant Target',
            value: `${analytics.suggestedPlantationIncrease}ha`,
            color: 'var(--green)',
            sub: `~${Math.round(analytics.suggestedPlantationIncrease * 400)} trees`,
            subColor: 'var(--green)'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel",
        style: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '14px 18px',
                    borderBottom: '1px solid var(--border)',
                    flexShrink: 0
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                alignItems: 'center',
                                gap: 10
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    style: {
                                        fontSize: 18
                                    },
                                    children: "📊"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                fontSize: 15,
                                                fontWeight: 700
                                            },
                                            children: "Stress Analytics"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                            lineNumber: 61,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-3",
                                            style: {
                                                fontSize: 11,
                                                marginTop: 1
                                            },
                                            children: [
                                                "Environmental analysis · ",
                                                selectedYear
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                            lineNumber: 62,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this),
                        mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "tag tag-purple",
                            children: "🤖 AI Forecast"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                            lineNumber: 65,
                            columnNumber: 35
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                    lineNumber: 57,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                lineNumber: 56,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 10
                        },
                        children: kpis.map((k, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "card",
                                initial: {
                                    opacity: 0,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: i * .06
                                },
                                style: {
                                    padding: '14px 12px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "label",
                                        style: {
                                            fontSize: 10,
                                            marginBottom: 6
                                        },
                                        children: k.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 78,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "display mono",
                                        style: {
                                            fontSize: 24,
                                            fontWeight: 800,
                                            color: k.color,
                                            lineHeight: 1
                                        },
                                        children: k.value
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 11,
                                            marginTop: 5,
                                            fontWeight: 600,
                                            color: k.subColor
                                        },
                                        children: k.sub
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 80,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, k.label, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                        lineNumber: 73,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    marginBottom: 12
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700
                                        },
                                        children: "Risk Distribution"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 88,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11
                                        },
                                        children: [
                                            data.features.length,
                                            " grids"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 89,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 87,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                width: "100%",
                                height: 150,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$PieChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PieChart"], {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$polar$2f$Pie$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Pie"], {
                                            data: risk,
                                            cx: "50%",
                                            cy: "50%",
                                            innerRadius: 38,
                                            outerRadius: 64,
                                            paddingAngle: 3,
                                            dataKey: "value",
                                            strokeWidth: 0,
                                            children: risk.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                                    fill: e.color
                                                }, i, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                    lineNumber: 95,
                                                    columnNumber: 36
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                            lineNumber: 93,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TT, {}, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 97,
                                                columnNumber: 33
                                            }, void 0)
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                            lineNumber: 97,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                    lineNumber: 92,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 91,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: 6,
                                    marginTop: 8
                                },
                                children: risk.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card",
                                        style: {
                                            padding: '8px 10px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 8,
                                            borderColor: `${r.color}15`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    width: 10,
                                                    height: 10,
                                                    borderRadius: 3,
                                                    background: r.color,
                                                    flexShrink: 0
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 104,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-2",
                                                        style: {
                                                            fontSize: 11
                                                        },
                                                        children: r.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 106,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 13,
                                                            fontWeight: 700,
                                                            color: r.color
                                                        },
                                                        children: [
                                                            r.value,
                                                            " ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-3",
                                                                style: {
                                                                    fontSize: 10
                                                                },
                                                                children: [
                                                                    "(",
                                                                    r.pct,
                                                                    "%)"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                                lineNumber: 107,
                                                                columnNumber: 106
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 107,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 105,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, r.name, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 100,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                        lineNumber: 86,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divider"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                        lineNumber: 114,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: 12
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            marginBottom: 3
                                        },
                                        children: "XGBoost Feature Importance"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 119,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11
                                        },
                                        children: "Drivers of OSI prediction accuracy"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 120,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 118,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 12
                                },
                                children: features.map((f, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    justifyContent: 'space-between',
                                                    marginBottom: 6
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: 8
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "mono",
                                                                style: {
                                                                    fontSize: 13,
                                                                    fontWeight: 700,
                                                                    color: f.color,
                                                                    width: 36
                                                                },
                                                                children: f.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                                lineNumber: 127,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-3",
                                                                style: {
                                                                    fontSize: 11
                                                                },
                                                                children: f.desc
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                                lineNumber: 128,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 126,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 13,
                                                            fontWeight: 700,
                                                            color: f.color
                                                        },
                                                        children: [
                                                            f.pct,
                                                            "%"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 130,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 125,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    height: 6,
                                                    borderRadius: 4,
                                                    background: `${f.color}15`,
                                                    overflow: 'hidden'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                    initial: {
                                                        width: 0
                                                    },
                                                    animate: {
                                                        width: `${f.pct}%`
                                                    },
                                                    transition: {
                                                        duration: 1,
                                                        delay: .4 + i * .1,
                                                        ease: 'easeOut'
                                                    },
                                                    style: {
                                                        height: '100%',
                                                        borderRadius: 4,
                                                        background: f.color
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                    lineNumber: 133,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 132,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, f.name, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 124,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 122,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                        lineNumber: 117,
                        columnNumber: 9
                    }, this),
                    mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "divider"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 145,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'var(--purple-a10)',
                                    border: '1px solid var(--purple-a20)',
                                    borderRadius: 12,
                                    padding: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: 'var(--purple)',
                                            marginBottom: 12,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 6
                                        },
                                        children: "🧠 Model Details"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 147,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'auto 1fr',
                                            gap: '8px 16px',
                                            fontSize: 12
                                        },
                                        children: [
                                            [
                                                'Algorithm',
                                                'XGBoost'
                                            ],
                                            [
                                                'R² Score',
                                                '0.966 ✅'
                                            ],
                                            [
                                                'Training',
                                                '2019–2023'
                                            ],
                                            [
                                                'Features',
                                                'AOD · NDVI · Temp · Year'
                                            ]
                                        ].map(([k, v])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].Fragment, {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-3",
                                                        style: {
                                                            fontWeight: 600
                                                        },
                                                        children: k
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 153,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "mono",
                                                        style: {
                                                            color: 'var(--text-1)',
                                                            fontWeight: 600
                                                        },
                                                        children: v
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                        lineNumber: 154,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, k, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                                lineNumber: 152,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                                lineNumber: 146,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
                lineNumber: 70,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx",
        lineNumber: 54,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/survivalModel.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateSurvival",
    ()=>calculateSurvival,
    "getSurvivalColor",
    ()=>getSurvivalColor,
    "getSurvivalSummary",
    ()=>getSurvivalSummary,
    "processAllGridsSurvival",
    ()=>processAllGridsSurvival
]);
/**
 * Engine 2: Tree Survival & Effectiveness Predictor
 * 
 * Heuristic-based model using research-backed ecological correlations.
 * No external training data needed — uses available satellite features.
 * 
 * Key factors:
 * - NDVI: Higher existing vegetation → better soil/water → better survival
 * - Temperature: Extreme heat kills saplings (optimal 20-32°C)
 * - AOD: High pollution stunts growth and reduces photosynthesis
 * - OSI: Higher stress areas need planting but may have worse conditions
 */ function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function round(value, decimals) {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}
function calculateSurvival(ndvi, temp, aod, osi) {
    // ---- Survival Probability Scoring ----
    let survival = 0.50; // base survival rate
    // NDVI Factor: Existing vegetation indicates soil quality, water availability
    // Higher NDVI = better ecosystem support for new trees
    if (ndvi > 0.40) survival += 0.22;
    else if (ndvi > 0.35) survival += 0.18;
    else if (ndvi > 0.30) survival += 0.14;
    else if (ndvi > 0.25) survival += 0.10;
    else if (ndvi > 0.20) survival += 0.05;
    else if (ndvi > 0.15) survival += 0.00;
    else if (ndvi > 0.10) survival -= 0.08;
    else survival -= 0.15; // very barren = very poor survival
    // Temperature Factor: Optimal range 20-32°C for most Delhi saplings
    // (Neem, Peepal, Banyan thrive in this range)
    if (temp >= 20 && temp <= 28) survival += 0.15;
    else if (temp > 28 && temp <= 32) survival += 0.10;
    else if (temp > 32 && temp <= 35) survival += 0.03;
    else if (temp > 35 && temp <= 38) survival -= 0.05;
    else if (temp > 38 && temp <= 42) survival -= 0.12;
    else if (temp > 42) survival -= 0.20; // extreme heat
    else if (temp < 20 && temp >= 10) survival += 0.05;
    else survival -= 0.10; // too cold (rare for Delhi)
    // Pollution/AOD Factor: High aerosol reduces photosynthesis
    if (aod < 500) survival += 0.12;
    else if (aod < 650) survival += 0.08;
    else if (aod < 750) survival += 0.03;
    else if (aod < 850) survival -= 0.02;
    else if (aod < 950) survival -= 0.08;
    else survival -= 0.12; // very high pollution
    // Urgency bonus: High-stress areas get slight boost (more resources allocated)
    if (osi > 850) survival += 0.02;
    else if (osi > 800) survival += 0.01;
    survival = clamp(survival, 0.05, 0.95);
    // ---- Expected NDVI Gain ----
    // Trees in low-NDVI areas have more room to improve
    // But survival probability limits actual gain
    const ndviHeadroom = Math.max(0, 0.45 - ndvi); // max potential NDVI
    const ndviGain = survival * ndviHeadroom * 0.35; // 35% of headroom achievable
    // ---- Stabilization Time (years) ----
    // How long until the plantation reaches ecological stability
    const baseStabilization = 3;
    const difficultyPenalty = (1 - survival) * 6;
    const tempPenalty = temp > 38 ? 1.5 : temp > 35 ? 0.5 : 0;
    const stabilizationYears = Math.round(baseStabilization + difficultyPenalty + tempPenalty);
    // ---- Composite Suitability Score (0-100) ----
    // Combines survival probability, impact potential, and urgency
    const survivalScore = survival * 40; // max 38 pts (0.95 * 40)
    const impactScore = Math.min(ndviGain * 300, 30); // max 30 pts
    const urgencyScore = clamp((osi - 650) / 200 * 30, 0, 30); // max 30 pts
    const suitabilityScore = clamp(survivalScore + impactScore + urgencyScore, 0, 100);
    return {
        survivalProbability: round(survival, 3),
        expectedNDVIGain: round(Math.max(0.001, ndviGain), 4),
        stabilizationYears: clamp(stabilizationYears, 2, 12),
        suitabilityScore: round(suitabilityScore, 1)
    };
}
function processAllGridsSurvival(data) {
    if (!data || !data.features) return [];
    const results = data.features.filter((f)=>f.properties && f.geometry && f.geometry.coordinates).map((feature)=>{
        const props = feature.properties;
        const coords = feature.geometry.coordinates[0];
        const centerLng = coords.reduce((sum, c)=>sum + (c[0] || 0), 0) / coords.length;
        const centerLat = coords.reduce((sum, c)=>sum + (c[1] || 0), 0) / coords.length;
        const survival = calculateSurvival(props.NDVI || 0, props.Temp || 30, props.AOD || 700, props.OSI || 700);
        return {
            gridId: props['system:index'] || 'unknown',
            coordinates: [
                centerLng,
                centerLat
            ],
            lat: centerLat,
            lng: centerLng,
            currentOSI: props.OSI || 0,
            currentNDVI: props.NDVI || 0,
            currentAOD: props.AOD || 0,
            currentTemp: props.Temp || 0,
            ...survival
        };
    });
    // Sort by suitability (best first)
    results.sort((a, b)=>b.suitabilityScore - a.suitabilityScore);
    return results;
}
function getSurvivalSummary(grids) {
    if (grids.length === 0) {
        return {
            avgSurvival: 0,
            medianSurvival: 0,
            bestSurvival: 0,
            worstSurvival: 0,
            avgNDVIGain: 0,
            totalSuitableGrids: 0,
            highSurvivalCount: 0,
            moderateSurvivalCount: 0,
            lowSurvivalCount: 0,
            avgStabilization: 0
        };
    }
    const sorted = [
        ...grids
    ].sort((a, b)=>a.survivalProbability - b.survivalProbability);
    const survProbs = grids.map((g)=>g.survivalProbability);
    return {
        avgSurvival: round(survProbs.reduce((s, v)=>s + v, 0) / survProbs.length, 3),
        medianSurvival: round(sorted[Math.floor(sorted.length / 2)].survivalProbability, 3),
        bestSurvival: round(Math.max(...survProbs), 3),
        worstSurvival: round(Math.min(...survProbs), 3),
        avgNDVIGain: round(grids.reduce((s, g)=>s + g.expectedNDVIGain, 0) / grids.length, 4),
        totalSuitableGrids: grids.filter((g)=>g.survivalProbability > 0.5).length,
        highSurvivalCount: grids.filter((g)=>g.survivalProbability >= 0.7).length,
        moderateSurvivalCount: grids.filter((g)=>g.survivalProbability >= 0.4 && g.survivalProbability < 0.7).length,
        lowSurvivalCount: grids.filter((g)=>g.survivalProbability < 0.4).length,
        avgStabilization: round(grids.reduce((s, g)=>s + g.stabilizationYears, 0) / grids.length, 1)
    };
}
function getSurvivalColor(probability) {
    if (probability >= 0.75) return '#22c55e'; // bright green
    if (probability >= 0.60) return '#84cc16'; // lime
    if (probability >= 0.45) return '#eab308'; // yellow
    if (probability >= 0.30) return '#f97316'; // orange
    return '#ef4444'; // red
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TreeSurvivalPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/chart/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/survivalModel.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const TT = ({ active, payload, label })=>{
    if (!active || !payload?.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            background: 'rgba(8,13,24,0.97)',
            border: '1px solid rgba(0,245,157,0.2)',
            borderRadius: 10,
            padding: '10px 14px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    marginBottom: 4
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            payload.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        fontSize: 12,
                        fontFamily: 'monospace',
                        color: e.fill
                    },
                    children: [
                        "Grids: ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: e.value
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                            lineNumber: 17,
                            columnNumber: 89
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, i, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
function TreeSurvivalPanel({ data }) {
    const { setSurvivalData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const grids = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["processAllGridsSurvival"])(data);
        setSurvivalData(r);
        return r;
    }, [
        data,
        setSurvivalData
    ]);
    const summary = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSurvivalSummary"])(grids), [
        grids
    ]);
    const dist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>[
            {
                range: '75–95%',
                count: grids.filter((g)=>g.survivalProbability >= 0.75).length,
                color: '#00f59d',
                label: 'Excellent'
            },
            {
                range: '60–75%',
                count: grids.filter((g)=>g.survivalProbability >= 0.6 && g.survivalProbability < 0.75).length,
                color: '#84cc16',
                label: 'Good'
            },
            {
                range: '45–60%',
                count: grids.filter((g)=>g.survivalProbability >= 0.45 && g.survivalProbability < 0.6).length,
                color: '#ffc107',
                label: 'Moderate'
            },
            {
                range: '30–45%',
                count: grids.filter((g)=>g.survivalProbability >= 0.3 && g.survivalProbability < 0.45).length,
                color: '#ff9100',
                label: 'Poor'
            },
            {
                range: '<30%',
                count: grids.filter((g)=>g.survivalProbability < 0.3).length,
                color: '#ff5983',
                label: 'Very Poor'
            }
        ], [
        grids
    ]);
    const top = grids.slice(0, 10);
    const kpis = [
        {
            label: 'Avg Survival',
            value: `${(summary.avgSurvival * 100).toFixed(1)}%`,
            color: 'var(--green)',
            sub: `Best: ${(summary.bestSurvival * 100).toFixed(0)}%`
        },
        {
            label: 'Suitable Grids',
            value: String(summary.totalSuitableGrids),
            color: 'var(--cyan)',
            sub: `of ${grids.length} (≥50%)`
        },
        {
            label: 'Avg NDVI Gain',
            value: `+${summary.avgNDVIGain.toFixed(4)}`,
            color: '#84cc16',
            sub: 'After 1 year'
        },
        {
            label: 'Stabilization',
            value: `${summary.avgStabilization}yr`,
            color: 'var(--blue)',
            sub: 'To ecological stability'
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel",
        style: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid rgba(0,245,157,0.08)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '14px 18px',
                    borderBottom: '1px solid var(--border)',
                    flexShrink: 0
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 18
                            },
                            children: "🌱"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: 15,
                                        fontWeight: 700
                                    },
                                    children: "Tree Survival Intelligence"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-3",
                                    style: {
                                        fontSize: 11,
                                        marginTop: 1
                                    },
                                    children: "AI-estimated sapling survival per 1km² grid"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 60,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                            lineNumber: 58,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                    lineNumber: 56,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            background: 'rgba(0,245,157,0.05)',
                            border: '1px solid rgba(0,245,157,0.12)',
                            borderRadius: 12,
                            padding: 14
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: 12,
                                color: 'rgba(0,245,157,0.75)',
                                lineHeight: 1.6
                            },
                            children: [
                                "🧠 Analyzes each grid's ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: 'var(--text-1)'
                                    },
                                    children: "vegetation (NDVI)"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 69,
                                    columnNumber: 37
                                }, this),
                                ",",
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: 'var(--text-1)'
                                    },
                                    children: "temperature"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this),
                                ", and",
                                ' ',
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: 'var(--text-1)'
                                    },
                                    children: "pollution (AOD)"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 71,
                                    columnNumber: 13
                                }, this),
                                " to estimate sapling survival probability. Higher NDVI + cooler temperatures = best outcomes."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 67,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: 10
                        },
                        children: kpis.map((k, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                className: "card",
                                initial: {
                                    opacity: 0,
                                    y: 8
                                },
                                animate: {
                                    opacity: 1,
                                    y: 0
                                },
                                transition: {
                                    delay: i * .06
                                },
                                style: {
                                    padding: '14px 12px'
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "label",
                                        style: {
                                            fontSize: 10,
                                            marginBottom: 6
                                        },
                                        children: k.label
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mono display",
                                        style: {
                                            fontSize: 22,
                                            fontWeight: 800,
                                            color: k.color,
                                            lineHeight: 1
                                        },
                                        children: k.value
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11,
                                            marginTop: 5
                                        },
                                        children: k.sub
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 84,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, k.label, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 79,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 77,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divider"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: 10
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            marginBottom: 2
                                        },
                                        children: "Survival Distribution"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 94,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11
                                        },
                                        children: "Grid count per survival probability band"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 95,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 93,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                width: "100%",
                                height: 110,
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                    data: dist,
                                    barCategoryGap: "25%",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                            dataKey: "range",
                                            fontSize: 10,
                                            tick: {
                                                fill: 'var(--text-3)',
                                                fontFamily: 'monospace'
                                            },
                                            tickLine: false,
                                            axisLine: false
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                            lineNumber: 99,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                                            hide: true
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                            lineNumber: 101,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                            content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TT, {}, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 102,
                                                columnNumber: 33
                                            }, void 0),
                                            cursor: {
                                                fill: 'rgba(255,255,255,0.03)'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                            lineNumber: 102,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                            dataKey: "count",
                                            radius: [
                                                4,
                                                4,
                                                0,
                                                0
                                            ],
                                            children: dist.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                                    fill: e.color,
                                                    fillOpacity: 0.85
                                                }, i, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                    lineNumber: 104,
                                                    columnNumber: 36
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                            lineNumber: 103,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 98,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 97,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexWrap: 'wrap',
                                    gap: 6,
                                    marginTop: 8
                                },
                                children: dist.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 5,
                                            fontSize: 11,
                                            padding: '3px 8px',
                                            borderRadius: 20,
                                            background: `${d.color}10`,
                                            border: `1px solid ${d.color}25`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    width: 8,
                                                    height: 8,
                                                    borderRadius: 2,
                                                    background: d.color,
                                                    display: 'inline-block'
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 112,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                style: {
                                                    color: 'var(--text-2)'
                                                },
                                                children: [
                                                    d.label,
                                                    ":"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 113,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono",
                                                style: {
                                                    fontWeight: 700,
                                                    color: d.color
                                                },
                                                children: d.count
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 114,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, d.range, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 108,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 92,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "divider"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 120,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    marginBottom: 12
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            marginBottom: 2
                                        },
                                        children: "🏆 Top 10 Plantation-Ready Grids"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11
                                        },
                                        children: "Ranked by suitability: survival × impact × urgency"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 126,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 124,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'flex',
                                    flexDirection: 'column',
                                    gap: 8
                                },
                                children: top.map((g, i)=>{
                                    const col = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSurvivalColor"])(g.survivalProbability);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                        className: "card",
                                        initial: {
                                            opacity: 0,
                                            x: -8
                                        },
                                        animate: {
                                            opacity: 1,
                                            x: 0
                                        },
                                        transition: {
                                            delay: .1 + i * .03
                                        },
                                        style: {
                                            padding: '12px 14px',
                                            borderColor: `${col}15`
                                        },
                                        whileHover: {
                                            scale: 1.01,
                                            borderColor: `${col}35`
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'space-between',
                                                    marginBottom: 8
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 10
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                width: 24,
                                                                height: 24,
                                                                borderRadius: 7,
                                                                background: col,
                                                                display: 'flex',
                                                                alignItems: 'center',
                                                                justifyContent: 'center',
                                                                fontSize: 11,
                                                                fontWeight: 800,
                                                                color: '#000',
                                                                flexShrink: 0
                                                            },
                                                            children: i + 1
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                            lineNumber: 138,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    style: {
                                                                        fontSize: 14,
                                                                        fontWeight: 600
                                                                    },
                                                                    children: [
                                                                        (g.survivalProbability * 100).toFixed(1),
                                                                        "% survival"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                                    lineNumber: 144,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "mono text-3",
                                                                    style: {
                                                                        fontSize: 11
                                                                    },
                                                                    children: [
                                                                        g.lat.toFixed(3),
                                                                        "°N · Score: ",
                                                                        g.suitabilityScore.toFixed(0),
                                                                        "/100"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                                    lineNumber: 147,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                            lineNumber: 143,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                    lineNumber: 137,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 136,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    height: 4,
                                                    borderRadius: 4,
                                                    background: `${col}15`,
                                                    marginBottom: 8
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        height: '100%',
                                                        borderRadius: 4,
                                                        width: `${g.survivalProbability * 100}%`,
                                                        background: col
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                    lineNumber: 153,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 152,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    display: 'grid',
                                                    gridTemplateColumns: 'repeat(4,1fr)',
                                                    gap: 4
                                                },
                                                children: [
                                                    {
                                                        k: 'NDVI+',
                                                        v: `+${g.expectedNDVIGain.toFixed(3)}`,
                                                        c: '#84cc16'
                                                    },
                                                    {
                                                        k: 'OSI',
                                                        v: g.currentOSI.toFixed(0),
                                                        c: 'var(--red)'
                                                    },
                                                    {
                                                        k: 'Temp',
                                                        v: `${g.currentTemp.toFixed(0)}°`,
                                                        c: 'var(--amber)'
                                                    },
                                                    {
                                                        k: 'Stab',
                                                        v: `${g.stabilizationYears}yr`,
                                                        c: 'var(--blue)'
                                                    }
                                                ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            textAlign: 'center'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "text-3",
                                                                style: {
                                                                    fontSize: 9,
                                                                    fontWeight: 700,
                                                                    textTransform: 'uppercase',
                                                                    letterSpacing: '0.05em',
                                                                    marginBottom: 2
                                                                },
                                                                children: m.k
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                                lineNumber: 164,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mono",
                                                                style: {
                                                                    fontSize: 12,
                                                                    fontWeight: 700,
                                                                    color: m.c
                                                                },
                                                                children: m.v
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                                lineNumber: 165,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, m.k, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                        lineNumber: 163,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                                lineNumber: 156,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, g.gridId, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                        lineNumber: 132,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                lineNumber: 128,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 123,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            background: 'rgba(255,193,7,0.06)',
                            border: '1px solid rgba(255,193,7,0.15)',
                            borderRadius: 12,
                            padding: 14,
                            textAlign: 'center'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                fontSize: 12,
                                color: 'var(--text-2)'
                            },
                            children: [
                                "✅ Survival loaded. Switch to ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    style: {
                                        color: 'var(--amber)'
                                    },
                                    children: "💰 Optimizer"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                                    lineNumber: 178,
                                    columnNumber: 42
                                }, this),
                                " to build your plantation plan."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                        lineNumber: 176,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx",
        lineNumber: 52,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/budgetOptimizer.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatINR",
    ()=>formatINR,
    "getDefaultBudgetConfig",
    ()=>getDefaultBudgetConfig,
    "optimizePlantation",
    ()=>optimizePlantation
]);
/**
 * Engine 3: Budget-Constrained Plantation Optimizer
 * 
 * Uses a greedy knapsack algorithm to select the optimal set of grids
 * that maximize environmental impact under a given budget constraint.
 * 
 * Impact Score = Survival_Probability × Expected_NDVI_Gain × OSI_Reduction_Potential
 * Selection = Greedy by efficiency ratio (impact per ₹)
 */ function round(value, decimals) {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}
const DEFAULT_CONFIG = {
    totalBudget: 5000000,
    costPerTree: 120,
    treesPerHectare: 400,
    plantableAreaPerGrid: 8
};
/**
 * Calculate the impact score for a single grid.
 * Higher score = more environmental benefit from planting here.
 */ function calculateImpactScore(grid) {
    // OSI Reduction Potential: how much benefit from reducing stress
    // Normalized to 0-1 range (grids with OSI > 700 benefit more)
    const osiReduction = Math.max(0, (grid.currentOSI - 650) / 250);
    // Combine the three factors
    const impact = grid.survivalProbability * grid.expectedNDVIGain * osiReduction;
    // Scale for readability (multiply by 1000)
    return round(impact * 1000, 3);
}
function optimizePlantation(survivalData, config = DEFAULT_CONFIG) {
    if (!survivalData || survivalData.length === 0) {
        return {
            selectedGrids: [],
            totalTrees: 0,
            totalCost: 0,
            budgetUtilization: 0,
            totalImpactScore: 0,
            averageSurvival: 0,
            gridsEvaluated: 0
        };
    }
    // Step 1: Score all grids
    const scoredGrids = survivalData.filter((g)=>g.survivalProbability > 0.15) // skip very low survival grids
    .map((grid)=>{
        const treesNeeded = config.plantableAreaPerGrid * config.treesPerHectare;
        const costForGrid = treesNeeded * config.costPerTree;
        const impactScore = calculateImpactScore(grid);
        const osiReduction = Math.max(0, (grid.currentOSI - 650) / 250);
        return {
            gridId: grid.gridId,
            coordinates: grid.coordinates,
            lat: grid.lat,
            lng: grid.lng,
            impactScore,
            efficiencyRatio: costForGrid > 0 ? round(impactScore / (costForGrid / 100000), 4) : 0,
            treesNeeded,
            costForGrid,
            survivalProb: grid.survivalProbability,
            expectedNDVIGain: grid.expectedNDVIGain,
            currentOSI: grid.currentOSI,
            osiReductionPotential: round(osiReduction, 3),
            rank: 0
        };
    });
    // Step 2: Sort by efficiency ratio (bang for buck)
    scoredGrids.sort((a, b)=>b.efficiencyRatio - a.efficiencyRatio);
    // Step 3: Greedy selection under budget constraint
    const selected = [];
    let remainingBudget = config.totalBudget;
    for (const grid of scoredGrids){
        // Stop when budget is exhausted
        if (remainingBudget < grid.costForGrid) continue;
        if (grid.impactScore <= 0) continue;
        grid.rank = selected.length + 1;
        selected.push(grid);
        remainingBudget -= grid.costForGrid;
        // Stop if no budget left at all
        if (remainingBudget <= 0) break;
    }
    // Calculate summary statistics
    const totalTrees = selected.reduce((s, g)=>s + g.treesNeeded, 0);
    const totalCost = config.totalBudget - remainingBudget;
    const totalImpact = selected.reduce((s, g)=>s + g.impactScore, 0);
    const avgSurvival = selected.length > 0 ? selected.reduce((s, g)=>s + g.survivalProb, 0) / selected.length : 0;
    return {
        selectedGrids: selected,
        totalTrees,
        totalCost: round(totalCost, 0),
        budgetUtilization: round(totalCost / config.totalBudget * 100, 1),
        totalImpactScore: round(totalImpact, 2),
        averageSurvival: round(avgSurvival, 3),
        gridsEvaluated: scoredGrids.length
    };
}
function formatINR(amount) {
    if (amount >= 10000000) return `₹${round(amount / 10000000, 2)} Cr`;
    if (amount >= 100000) return `₹${round(amount / 100000, 2)} L`;
    if (amount >= 1000) return `₹${round(amount / 1000, 1)}K`;
    return `₹${amount}`;
}
function getDefaultBudgetConfig() {
    return {
        ...DEFAULT_CONFIG
    };
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/roiCalculator.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "calculateROI",
    ()=>calculateROI,
    "generatePolicySummary",
    ()=>generatePolicySummary,
    "getROIGrade",
    ()=>getROIGrade
]);
/**
 * Engine 4: Environmental Return on Investment (ROI) Calculator
 *
 * Computes environmental impact metrics from the optimized plantation plan.
 * Useful for policymakers to quantify the value of their investment.
 *
 * Constants are based on published ecological research:
 * - Avg mature tree absorbs ~22 kg CO₂/year (EPA data)
 * - Avg mature tree produces ~100 kg O₂/year
 * - Avg mature tree retains ~15,000 liters water/year (intercepting rainfall)
 */ function round(value, decimals) {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
// Ecological constants (per tree, per year, at maturity)
const CO2_ABSORPTION_KG_PER_TREE = 22;
const O2_PRODUCTION_KG_PER_TREE = 100;
const WATER_RETENTION_LITERS_PER_TREE = 15000;
const MATURITY_FACTOR_YEAR1 = 0.15; // saplings absorb less in year 1
function calculateROI(optimization, config) {
    const { selectedGrids, totalTrees, totalCost } = optimization;
    if (selectedGrids.length === 0) {
        return {
            predictedOSIReduction: 0,
            riskCategoryImprovement: 0,
            co2AbsorptionTonnes: 0,
            impactPerLakh: 0,
            environmentalROI: 0,
            oxygenGeneratedKg: 0,
            treesPerCriticalZone: 0,
            waterRetentionLiters: 0
        };
    }
    // 1. Predicted OSI Reduction (avg across selected grids)
    const avgOSIReduction = selectedGrids.reduce((sum, g)=>{
        // OSI drops proportional to survival × NDVI gain × current stress
        const reduction = g.currentOSI * g.survivalProb * g.expectedNDVIGain * 0.6;
        return sum + reduction;
    }, 0) / selectedGrids.length;
    // 2. Risk Category Improvement %
    // Grids likely to improve at least one risk category
    const improvingGrids = selectedGrids.filter((g)=>g.survivalProb > 0.45 && g.expectedNDVIGain > 0.015).length;
    const riskImprovement = improvingGrids / selectedGrids.length * 100;
    // 3. CO₂ Absorption (1st year estimate with survival factored in)
    const effectiveTrees = selectedGrids.reduce((sum, g)=>sum + g.treesNeeded * g.survivalProb, 0);
    const co2Year1 = effectiveTrees * CO2_ABSORPTION_KG_PER_TREE * MATURITY_FACTOR_YEAR1;
    const co2Tonnes = co2Year1 / 1000;
    // 4. Oxygen Generation
    const o2Year1 = effectiveTrees * O2_PRODUCTION_KG_PER_TREE * MATURITY_FACTOR_YEAR1;
    // 5. Water Retention
    const waterRetention = effectiveTrees * WATER_RETENTION_LITERS_PER_TREE * MATURITY_FACTOR_YEAR1;
    // 6. Impact per Lakh (₹1,00,000)
    const impactPerLakh = totalCost > 0 ? optimization.totalImpactScore / (totalCost / 100000) : 0;
    // 7. Trees per critical zone
    const criticalGrids = selectedGrids.filter((g)=>g.currentOSI >= 800);
    const treesPerCritical = criticalGrids.length > 0 ? totalTrees / criticalGrids.length : totalTrees;
    // 8. Composite Environmental ROI Score (0–100)
    const osiScore = clamp(avgOSIReduction / 60, 0, 1) * 25; // max 25
    const riskScore = riskImprovement / 100 * 25; // max 25
    const co2Score = clamp(co2Tonnes / 100, 0, 1) * 25; // max 25
    const efficiencyScore = clamp(impactPerLakh * 50, 0, 1) * 25; // max 25
    const environmentalROI = clamp(osiScore + riskScore + co2Score + efficiencyScore, 0, 100);
    return {
        predictedOSIReduction: round(avgOSIReduction, 1),
        riskCategoryImprovement: round(riskImprovement, 1),
        co2AbsorptionTonnes: round(co2Tonnes, 1),
        impactPerLakh: round(impactPerLakh, 4),
        environmentalROI: round(environmentalROI, 1),
        oxygenGeneratedKg: round(o2Year1, 0),
        treesPerCriticalZone: round(treesPerCritical, 0),
        waterRetentionLiters: round(waterRetention, 0)
    };
}
function getROIGrade(score) {
    if (score >= 80) return {
        label: 'Excellent',
        color: '#22c55e'
    };
    if (score >= 60) return {
        label: 'Good',
        color: '#84cc16'
    };
    if (score >= 40) return {
        label: 'Moderate',
        color: '#eab308'
    };
    if (score >= 20) return {
        label: 'Low',
        color: '#f97316'
    };
    return {
        label: 'Poor',
        color: '#ef4444'
    };
}
function generatePolicySummary(roi, optimization, config) {
    const budget = config.totalBudget >= 10000000 ? `₹${round(config.totalBudget / 10000000, 2)} Crore` : `₹${round(config.totalBudget / 100000, 1)} Lakh`;
    return `With a budget of ${budget}, the optimized plan plants ${optimization.totalTrees.toLocaleString()} trees across ${optimization.selectedGrids.length} high-impact grids. ` + `Expected first-year outcomes: ${roi.co2AbsorptionTonnes} tonnes CO₂ absorbed, ` + `${roi.oxygenGeneratedKg.toLocaleString()} kg oxygen generated, ` + `and an average OSI reduction of ${roi.predictedOSIReduction} points. ` + `${roi.riskCategoryImprovement}% of selected zones are expected to improve their risk category. ` + `Environmental ROI Score: ${roi.environmentalROI}/100.`;
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>BudgetPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/chart/BarChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/Bar.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Cell.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/budgetOptimizer.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$roiCalculator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/roiCalculator.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/survivalModel.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
const TT = ({ active, payload, label })=>{
    if (!active || !payload?.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            background: 'rgba(8,13,24,0.97)',
            border: '1px solid rgba(255,193,7,0.2)',
            borderRadius: 10,
            padding: '10px 14px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    marginBottom: 4
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                lineNumber: 17,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            payload.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        fontSize: 12,
                        fontFamily: 'monospace',
                        color: 'var(--amber)'
                    },
                    children: [
                        "Impact: ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: typeof e.value === 'number' ? e.value.toFixed(3) : e.value
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                            lineNumber: 20,
                            columnNumber: 19
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, i, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
function BudgetPanel({ data }) {
    const { survivalData, budgetConfig, setBudgetConfig, optimizationResult, setOptimizationResult, roiResult, setROIResult, activeEngine } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const [expanded, setExpanded] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (!survivalData?.length) return;
        const r = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["optimizePlantation"])(survivalData, budgetConfig);
        setOptimizationResult(r);
        setROIResult((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$roiCalculator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["calculateROI"])(r, budgetConfig));
        setExpanded(null);
    }, [
        survivalData,
        budgetConfig,
        setOptimizationResult,
        setROIResult
    ]);
    const grade = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>roiResult ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$roiCalculator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getROIGrade"])(roiResult.environmentalROI) : null, [
        roiResult
    ]);
    const policy = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>roiResult && optimizationResult ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$roiCalculator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["generatePolicySummary"])(roiResult, optimizationResult, budgetConfig) : null, [
        roiResult,
        optimizationResult,
        budgetConfig
    ]);
    const chartData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>optimizationResult ? optimizationResult.selectedGrids.slice(0, 15).map((g, i)=>({
                name: `#${i + 1}`,
                impact: g.impactScore,
                color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSurvivalColor"])(g.survivalProb)
            })) : [], [
        optimizationResult
    ]);
    const isROI = activeEngine === 'roi';
    const costPGrid = budgetConfig.plantableAreaPerGrid * budgetConfig.treesPerHectare * budgetConfig.costPerTree;
    const maxGrids = Math.floor(budgetConfig.totalBudget / costPGrid);
    const budgetPct = (budgetConfig.totalBudget - 500000) / (50000000 - 500000) * 100;
    const costPct = (budgetConfig.costPerTree - 50) / (300 - 50) * 100;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel",
        style: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: `1px solid ${isROI ? 'rgba(68,138,255,0.1)' : 'rgba(255,193,7,0.08)'}`
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '14px 18px',
                    borderBottom: '1px solid var(--border)',
                    flexShrink: 0
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 18
                            },
                            children: isROI ? '📊' : '💰'
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                            lineNumber: 56,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: 15,
                                        fontWeight: 700
                                    },
                                    children: isROI ? 'Environmental ROI' : 'Budget Optimizer'
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                    lineNumber: 58,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-3",
                                    style: {
                                        fontSize: 11,
                                        marginTop: 1
                                    },
                                    children: isROI ? 'CO₂, O₂ & OSI return per ₹ invested' : 'Greedy knapsack: max-impact within budget'
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                    lineNumber: 59,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                            lineNumber: 57,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20
                },
                children: [
                    !isROI && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 16
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(255,193,7,0.06)',
                                    border: '1px solid rgba(255,193,7,0.15)',
                                    borderRadius: 12,
                                    padding: 14
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    style: {
                                        fontSize: 12,
                                        color: 'rgba(255,193,7,0.8)',
                                        lineHeight: 1.6
                                    },
                                    children: [
                                        "💡 Set budget → ranks all grids by ",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                            style: {
                                                color: 'var(--amber)'
                                            },
                                            children: "Impact Score"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                            lineNumber: 73,
                                            columnNumber: 52
                                        }, this),
                                        " (Survival × NDVI Gain × Stress) → greedily picks highest-value grids until budget is exhausted."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                    lineNumber: 72,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 71,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "Total Budget"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 80,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono display",
                                                style: {
                                                    fontSize: 22,
                                                    fontWeight: 800,
                                                    color: 'var(--amber)'
                                                },
                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(budgetConfig.totalBudget)
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 81,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: 500000,
                                        max: 50000000,
                                        step: 500000,
                                        value: budgetConfig.totalBudget,
                                        onChange: (e)=>setBudgetConfig({
                                                totalBudget: +e.target.value
                                            }),
                                        className: "slider-amber",
                                        style: {
                                            '--pct': `${budgetPct}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 83,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginTop: 4
                                        },
                                        children: [
                                            '₹5L',
                                            '₹25L',
                                            '₹5Cr'
                                        ].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono text-3",
                                                style: {
                                                    fontSize: 10
                                                },
                                                children: l
                                            }, l, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 88,
                                                columnNumber: 49
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 87,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 78,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "Cost / Tree"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 95,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono display",
                                                style: {
                                                    fontSize: 22,
                                                    fontWeight: 800,
                                                    color: 'var(--amber)'
                                                },
                                                children: [
                                                    "₹",
                                                    budgetConfig.costPerTree
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 96,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 94,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "range",
                                        min: 50,
                                        max: 300,
                                        step: 10,
                                        value: budgetConfig.costPerTree,
                                        onChange: (e)=>setBudgetConfig({
                                                costPerTree: +e.target.value
                                            }),
                                        className: "slider-amber",
                                        style: {
                                            '--pct': `${costPct}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 98,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            marginTop: 4
                                        },
                                        children: [
                                            '₹50',
                                            '₹175',
                                            '₹300'
                                        ].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono text-3",
                                                style: {
                                                    fontSize: 10
                                                },
                                                children: l
                                            }, l, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 103,
                                                columnNumber: 49
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 93,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(3,1fr)',
                                    gap: 8
                                },
                                children: [
                                    {
                                        label: 'Cost / Grid',
                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(costPGrid),
                                        color: 'var(--amber)'
                                    },
                                    {
                                        label: 'Max Grids',
                                        value: String(maxGrids),
                                        color: 'var(--amber)'
                                    },
                                    {
                                        label: 'Max Trees',
                                        value: (maxGrids * budgetConfig.plantableAreaPerGrid * budgetConfig.treesPerHectare).toLocaleString(),
                                        color: 'var(--green)'
                                    }
                                ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card",
                                        style: {
                                            padding: '10px 8px',
                                            textAlign: 'center',
                                            borderColor: 'rgba(255,193,7,0.1)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "label",
                                                style: {
                                                    fontSize: 9,
                                                    marginBottom: 5
                                                },
                                                children: b.label
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 115,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mono",
                                                style: {
                                                    fontSize: 13,
                                                    fontWeight: 800,
                                                    color: b.color
                                                },
                                                children: b.value
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 116,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, b.label, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 114,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 108,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                whileHover: survivalData ? {
                                    scale: 1.01
                                } : {},
                                whileTap: survivalData ? {
                                    scale: .99
                                } : {},
                                onClick: run,
                                disabled: !survivalData,
                                className: "btn btn-amber",
                                style: {
                                    width: '100%',
                                    padding: '13px 0',
                                    fontSize: 13
                                },
                                children: survivalData ? `⚡ Optimize · Best ${maxGrids} Grids` : '⏳ Load Survival AI tab first'
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 122,
                                columnNumber: 13
                            }, this),
                            !survivalData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-3",
                                style: {
                                    fontSize: 11,
                                    textAlign: 'center'
                                },
                                children: "Switch to 🌱 Survival AI → then return"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 127,
                                columnNumber: 31
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this),
                    optimizationResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 10
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 20
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    display: 'grid',
                                    gridTemplateColumns: '1fr 1fr',
                                    gap: 10
                                },
                                children: [
                                    {
                                        label: 'Grids Selected',
                                        value: String(optimizationResult.selectedGrids.length),
                                        sub: `of ${optimizationResult.gridsEvaluated} viable`,
                                        color: 'var(--amber)'
                                    },
                                    {
                                        label: 'Trees Planted',
                                        value: optimizationResult.totalTrees.toLocaleString(),
                                        sub: `${budgetConfig.treesPerHectare}/ha density`,
                                        color: 'var(--green)'
                                    },
                                    {
                                        label: 'Budget Used',
                                        value: `${optimizationResult.budgetUtilization}%`,
                                        sub: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(optimizationResult.totalCost),
                                        color: '#ff9100'
                                    },
                                    {
                                        label: 'Avg Survival',
                                        value: `${(optimizationResult.averageSurvival * 100).toFixed(1)}%`,
                                        sub: 'across selected grids',
                                        color: 'var(--cyan)'
                                    }
                                ].map((k)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "card",
                                        style: {
                                            padding: '14px 12px',
                                            borderColor: 'rgba(255,193,7,0.08)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "label",
                                                style: {
                                                    fontSize: 10,
                                                    marginBottom: 6
                                                },
                                                children: k.label
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 143,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mono display",
                                                style: {
                                                    fontSize: 22,
                                                    fontWeight: 800,
                                                    color: k.color,
                                                    lineHeight: 1
                                                },
                                                children: k.value
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 144,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-3",
                                                style: {
                                                    fontSize: 11,
                                                    marginTop: 5
                                                },
                                                children: k.sub
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 145,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, k.label, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 142,
                                        columnNumber: 17
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 135,
                                columnNumber: 13
                            }, this),
                            chartData.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            marginBottom: 8
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    fontSize: 13,
                                                    fontWeight: 700,
                                                    marginBottom: 2
                                                },
                                                children: "Impact Score (Top 15 Grids)"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 154,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-3",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "Bar height = environmental benefit · Color = survival probability"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 155,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 153,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                        width: "100%",
                                        height: 100,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$BarChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BarChart"], {
                                            data: chartData,
                                            barCategoryGap: "22%",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                    dataKey: "name",
                                                    fontSize: 9,
                                                    tick: {
                                                        fill: 'var(--text-3)',
                                                        fontFamily: 'monospace'
                                                    },
                                                    tickLine: false,
                                                    axisLine: false
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                                                    hide: true
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                    lineNumber: 160,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                    content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TT, {}, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 161,
                                                        columnNumber: 39
                                                    }, void 0),
                                                    cursor: {
                                                        fill: 'rgba(255,255,255,0.03)'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Bar$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Bar"], {
                                                    dataKey: "impact",
                                                    radius: [
                                                        3,
                                                        3,
                                                        0,
                                                        0
                                                    ],
                                                    children: chartData.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Cell$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Cell"], {
                                                            fill: e.color,
                                                            fillOpacity: 0.85
                                                        }, i, false, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                            lineNumber: 163,
                                                            columnNumber: 47
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                    lineNumber: 162,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                            lineNumber: 158,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 157,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 152,
                                columnNumber: 15
                            }, this),
                            roiResult && grade && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(68,138,255,0.06)',
                                    border: '1px solid rgba(68,138,255,0.15)',
                                    borderRadius: 12,
                                    padding: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'flex-start',
                                            marginBottom: 14
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "label",
                                                        style: {
                                                            fontSize: 11,
                                                            marginBottom: 4
                                                        },
                                                        children: "Environmental ROI"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 175,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 11
                                                        },
                                                        children: "CO₂ + O₂ + OSI composite"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 176,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 174,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    textAlign: 'right'
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono display",
                                                        style: {
                                                            fontSize: 36,
                                                            fontWeight: 900,
                                                            lineHeight: 1,
                                                            color: grade.color
                                                        },
                                                        children: roiResult.environmentalROI
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 179,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 12,
                                                            fontWeight: 700,
                                                            color: grade.color
                                                        },
                                                        children: grade.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 180,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 178,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 173,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: 8
                                        },
                                        children: [
                                            {
                                                label: 'CO₂ Absorbed',
                                                value: `${roiResult.co2AbsorptionTonnes}t/yr`,
                                                color: 'var(--blue)'
                                            },
                                            {
                                                label: 'O₂ Generated',
                                                value: `${roiResult.oxygenGeneratedKg.toLocaleString()}kg`,
                                                color: 'var(--cyan)'
                                            },
                                            {
                                                label: 'OSI Reduction',
                                                value: `−${roiResult.predictedOSIReduction}`,
                                                color: 'var(--green)'
                                            },
                                            {
                                                label: 'Risk Improved',
                                                value: `${roiResult.riskCategoryImprovement}%`,
                                                color: '#84cc16'
                                            }
                                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card",
                                                style: {
                                                    padding: '10px 12px',
                                                    borderColor: `${m.color}15`
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 10,
                                                            marginBottom: 4
                                                        },
                                                        children: m.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 191,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 14,
                                                            fontWeight: 800,
                                                            color: m.color
                                                        },
                                                        children: m.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 192,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, m.label, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 190,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 183,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 172,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: 10
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 13,
                                                            fontWeight: 700
                                                        },
                                                        children: "📍 Where to Plant"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 203,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 11,
                                                            marginTop: 1
                                                        },
                                                        children: "Each row = 1km² grid · Click to expand"
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 204,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 202,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "tag tag-amber",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: [
                                                    optimizationResult.selectedGrids.length,
                                                    " grids"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 206,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 201,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            flexDirection: 'column',
                                            gap: 6
                                        },
                                        children: optimizationResult.selectedGrids.map((g, i)=>{
                                            const rankCol = i < 3 ? 'var(--red)' : i < 8 ? 'var(--amber)' : i < 15 ? '#ffc107' : 'var(--text-3)';
                                            const isOpen = expanded === i;
                                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card",
                                                style: {
                                                    padding: '12px 14px',
                                                    cursor: 'pointer',
                                                    borderColor: isOpen ? 'rgba(255,193,7,0.3)' : 'var(--border)',
                                                    background: isOpen ? 'rgba(255,193,7,0.04)' : 'var(--card)',
                                                    transition: 'all .2s'
                                                },
                                                onClick: ()=>setExpanded((prev)=>prev === i ? null : i),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between'
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: 10
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            width: 22,
                                                                            height: 22,
                                                                            borderRadius: 6,
                                                                            background: rankCol,
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            justifyContent: 'center',
                                                                            fontSize: 10,
                                                                            fontWeight: 800,
                                                                            color: '#000',
                                                                            flexShrink: 0
                                                                        },
                                                                        children: g.rank
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                        lineNumber: 220,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mono",
                                                                                style: {
                                                                                    fontSize: 12,
                                                                                    fontWeight: 600
                                                                                },
                                                                                children: [
                                                                                    g.lat.toFixed(3),
                                                                                    "°N, ",
                                                                                    g.lng.toFixed(3),
                                                                                    "°E"
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                                lineNumber: 226,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "text-3",
                                                                                style: {
                                                                                    fontSize: 11
                                                                                },
                                                                                children: g.lat > 28.7 ? 'North Delhi' : g.lat > 28.6 ? 'Central' : g.lat > 28.5 ? 'South Delhi' : 'New Delhi'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                                lineNumber: 229,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                        lineNumber: 225,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                lineNumber: 219,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    textAlign: 'right'
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "mono",
                                                                        style: {
                                                                            fontSize: 15,
                                                                            fontWeight: 800,
                                                                            color: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$survivalModel$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getSurvivalColor"])(g.survivalProb)
                                                                        },
                                                                        children: [
                                                                            (g.survivalProb * 100).toFixed(0),
                                                                            "%"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                        lineNumber: 235,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-3",
                                                                        style: {
                                                                            fontSize: 11
                                                                        },
                                                                        children: [
                                                                            g.treesNeeded,
                                                                            " trees"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                        lineNumber: 238,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                lineNumber: 234,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 218,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                                        children: isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                            initial: {
                                                                opacity: 0,
                                                                height: 0
                                                            },
                                                            animate: {
                                                                opacity: 1,
                                                                height: 'auto'
                                                            },
                                                            exit: {
                                                                opacity: 0,
                                                                height: 0
                                                            },
                                                            style: {
                                                                overflow: 'hidden'
                                                            },
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    marginTop: 12,
                                                                    paddingTop: 12,
                                                                    borderTop: '1px solid var(--border)',
                                                                    display: 'grid',
                                                                    gridTemplateColumns: '1fr 1fr',
                                                                    gap: 8
                                                                },
                                                                children: [
                                                                    {
                                                                        label: 'Cost',
                                                                        value: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$budgetOptimizer$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatINR"])(g.costForGrid),
                                                                        color: 'var(--amber)'
                                                                    },
                                                                    {
                                                                        label: 'NDVI Gain',
                                                                        value: `+${g.expectedNDVIGain.toFixed(4)}`,
                                                                        color: '#84cc16'
                                                                    },
                                                                    {
                                                                        label: 'Current OSI',
                                                                        value: g.currentOSI.toFixed(0),
                                                                        color: 'var(--red)'
                                                                    },
                                                                    {
                                                                        label: 'Impact',
                                                                        value: g.impactScore.toFixed(3),
                                                                        color: 'var(--cyan)'
                                                                    }
                                                                ].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "card",
                                                                        style: {
                                                                            padding: '8px 10px'
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "text-3",
                                                                                style: {
                                                                                    fontSize: 10,
                                                                                    marginBottom: 3
                                                                                },
                                                                                children: d.label
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                                lineNumber: 255,
                                                                                columnNumber: 35
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mono",
                                                                                style: {
                                                                                    fontSize: 13,
                                                                                    fontWeight: 700,
                                                                                    color: d.color
                                                                                },
                                                                                children: d.value
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                                lineNumber: 256,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        ]
                                                                    }, d.label, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                        lineNumber: 254,
                                                                        columnNumber: 33
                                                                    }, this))
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                                lineNumber: 246,
                                                                columnNumber: 29
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                            lineNumber: 244,
                                                            columnNumber: 27
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                        lineNumber: 242,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, `${g.gridId}-${i}`, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                                lineNumber: 213,
                                                columnNumber: 21
                                            }, this);
                                        })
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 208,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 200,
                                columnNumber: 13
                            }, this),
                            policy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(68,138,255,0.05)',
                                    border: '1px solid rgba(68,138,255,0.12)',
                                    borderRadius: 12,
                                    padding: 14
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 12,
                                            fontWeight: 700,
                                            color: 'var(--blue)',
                                            marginBottom: 8
                                        },
                                        children: "📋 Policy Brief"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 272,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        style: {
                                            fontSize: 12,
                                            color: 'var(--text-2)',
                                            lineHeight: 1.7
                                        },
                                        children: policy
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                        lineNumber: 273,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                                lineNumber: 271,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                        lineNumber: 133,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
                lineNumber: 66,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx",
        lineNumber: 51,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/impactSimulator.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getImprovementSummary",
    ()=>getImprovementSummary,
    "simulateImpact",
    ()=>simulateImpact
]);
/**
 * Engine 5: Multi-Year Environmental Impact Simulator
 *
 * Simulates the ecological impact of tree plantation over 4 years (2025-2028).
 * 
 * For each year:
 * 1. Trees grow → NDVI increases in planted grids
 * 2. Air quality improves → AOD decreases slightly
 * 3. Updated features → OSI recalculated
 * 4. Cumulative CO₂ absorption computed
 * 
 * Growth model: Logistic curve — slow start, rapid mid-growth, plateau
 */ function round(value, decimals) {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}
function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
}
function getRiskLevel(osi) {
    if (osi < 700) return 'Low';
    if (osi < 750) return 'Moderate';
    if (osi < 800) return 'High';
    return 'Critical';
}
// Logistic growth curve: slow start, rapid middle, plateau
function growthFactor(yearsSincePlanting) {
    // S-curve: 0→~0.95 over 7 years, inflection at year 3
    return 1 / (1 + Math.exp(-1.2 * (yearsSincePlanting - 3)));
}
const CO2_PER_TREE_KG = 22;
const O2_PER_TREE_KG = 100;
/**
 * Deep clone features for mutation safety
 */ function cloneFeatures(features) {
    return features.map((f)=>({
            ...f,
            properties: {
                ...f.properties
            },
            geometry: {
                ...f.geometry
            }
        }));
}
function simulateImpact(baseData, selectedGrids, years = [
    2025,
    2026,
    2027,
    2028
], plantingYear = 2024) {
    if (!baseData || !baseData.features || selectedGrids.length === 0) {
        return years.map((year)=>({
                year,
                avgOSI: 0,
                criticalZones: 0,
                highRiskZones: 0,
                avgNDVI: 0,
                co2AbsorbedCumulative: 0,
                oxygenGenerated: 0,
                gridSnapshots: []
            }));
    }
    const selectedIds = new Set(selectedGrids.map((g)=>g.gridId));
    const gridLookup = new Map(selectedGrids.map((g)=>[
            g.gridId,
            g
        ]));
    let currentFeatures = cloneFeatures(baseData.features);
    const snapshots = [];
    let cumulativeCO2 = 0;
    let cumulativeO2 = 0;
    for (const year of years){
        const yearsSincePlanting = year - plantingYear;
        const growth = growthFactor(yearsSincePlanting);
        // Update planted grids
        currentFeatures = currentFeatures.map((f)=>{
            const id = f.properties['system:index'];
            if (!selectedIds.has(id)) return f;
            const grid = gridLookup.get(id);
            const newFeature = {
                ...f,
                properties: {
                    ...f.properties
                }
            };
            // NDVI increases as trees grow (logistic curve × survival × expected gain)
            const ndviIncrease = grid.expectedNDVIGain * growth * grid.survivalProb;
            newFeature.properties.NDVI = clamp(f.properties.NDVI + ndviIncrease, 0, 0.8);
            // AOD decreases slightly (trees filter particulates)
            const aodReduction = grid.survivalProb * growth * 0.04; // up to 4% reduction
            newFeature.properties.AOD = Math.max(200, f.properties.AOD * (1 - aodReduction));
            // Recalculate OSI based on updated features
            // Simplified OSI model: OSI decreases when NDVI increases and AOD decreases
            const ndviEffect = ndviIncrease * -180; // more vegetation → lower stress
            const aodEffect = (newFeature.properties.AOD - f.properties.AOD) * 0.08;
            newFeature.properties.OSI = clamp(f.properties.OSI + ndviEffect + aodEffect, 350, 1000);
            newFeature.properties.Risk_Level = getRiskLevel(newFeature.properties.OSI);
            return newFeature;
        });
        // Calculate yearly CO₂ and O₂
        const effectiveTreesThisYear = selectedGrids.reduce((sum, g)=>{
            const survivalDecay = Math.max(0.85, 1 - (1 - g.survivalProb) * 0.1 * yearsSincePlanting);
            return sum + g.treesNeeded * g.survivalProb * survivalDecay * growth;
        }, 0);
        const yearCO2 = effectiveTreesThisYear * CO2_PER_TREE_KG / 1000;
        const yearO2 = effectiveTreesThisYear * O2_PER_TREE_KG / 1000;
        cumulativeCO2 += yearCO2;
        cumulativeO2 += yearO2;
        // Build snapshot
        const osiValues = currentFeatures.map((f)=>f.properties.OSI);
        const ndviValues = currentFeatures.map((f)=>f.properties.NDVI);
        const gridSnapshots = currentFeatures.map((f)=>({
                gridId: f.properties['system:index'],
                osi: round(f.properties.OSI, 1),
                ndvi: round(f.properties.NDVI, 4),
                aod: round(f.properties.AOD, 1),
                riskLevel: f.properties.Risk_Level
            }));
        snapshots.push({
            year,
            avgOSI: round(osiValues.reduce((s, v)=>s + v, 0) / osiValues.length, 1),
            criticalZones: currentFeatures.filter((f)=>f.properties.OSI >= 800).length,
            highRiskZones: currentFeatures.filter((f)=>f.properties.OSI >= 750 && f.properties.OSI < 800).length,
            avgNDVI: round(ndviValues.reduce((s, v)=>s + v, 0) / ndviValues.length, 4),
            co2AbsorbedCumulative: round(cumulativeCO2, 1),
            oxygenGenerated: round(cumulativeO2, 1),
            gridSnapshots
        });
    }
    return snapshots;
}
function getImprovementSummary(baselineData, snapshots) {
    if (!snapshots.length || !baselineData?.features?.length) {
        return {
            osiReduction: 0,
            osiReductionPercent: 0,
            criticalZoneReduction: 0,
            ndviIncrease: 0,
            totalCO2: 0,
            totalO2: 0,
            finalYear: 0
        };
    }
    const baseOSI = baselineData.features.reduce((s, f)=>s + f.properties.OSI, 0) / baselineData.features.length;
    const baseCritical = baselineData.features.filter((f)=>f.properties.OSI >= 800).length;
    const baseNDVI = baselineData.features.reduce((s, f)=>s + f.properties.NDVI, 0) / baselineData.features.length;
    const final = snapshots[snapshots.length - 1];
    return {
        osiReduction: round(baseOSI - final.avgOSI, 1),
        osiReductionPercent: round((baseOSI - final.avgOSI) / baseOSI * 100, 1),
        criticalZoneReduction: baseCritical - final.criticalZones,
        ndviIncrease: round(final.avgNDVI - baseNDVI, 4),
        totalCO2: final.co2AbsorbedCumulative,
        totalO2: final.oxygenGenerated,
        finalYear: final.year
    };
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>SimulationPanel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/chart/AreaChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/Area.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/chart/LineChart.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/Line.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/XAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/YAxis.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/cartesian/CartesianGrid.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/Tooltip.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/recharts/es6/component/ResponsiveContainer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$impactSimulator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/engines/impactSimulator.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
const TT = ({ active, payload, label })=>{
    if (!active || !payload?.length) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            background: 'rgba(8,13,24,0.97)',
            border: '1px solid rgba(179,136,255,0.2)',
            borderRadius: 10,
            padding: '10px 14px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                style: {
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--text-1)',
                    marginBottom: 4,
                    fontFamily: 'monospace'
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                lineNumber: 15,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            payload.map((e, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    style: {
                        fontSize: 12,
                        fontFamily: 'monospace',
                        color: e.stroke || e.color
                    },
                    children: [
                        e.name,
                        ": ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                            children: typeof e.value === 'number' ? e.value.toFixed(2) : e.value
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                            lineNumber: 18,
                            columnNumber: 21
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, i, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                    lineNumber: 17,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0)))
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
        lineNumber: 14,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
};
function SimulationPanel({ data }) {
    const { optimizationResult, simulationSnapshots, setSimulationSnapshots, simulationYear, setSimulationYear } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    const run = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (!optimizationResult || !data) return;
        setSimulationSnapshots((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$impactSimulator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["simulateImpact"])(data, optimizationResult.selectedGrids));
    }, [
        data,
        optimizationResult,
        setSimulationSnapshots
    ]);
    const improvement = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>simulationSnapshots ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$engines$2f$impactSimulator$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getImprovementSummary"])(data, simulationSnapshots) : null, [
        data,
        simulationSnapshots
    ]);
    const chartData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!simulationSnapshots || !data) return [];
        const baseOSI = data.features.reduce((s, f)=>s + f.properties.OSI, 0) / data.features.length;
        const baseCrit = data.features.filter((f)=>f.properties.OSI >= 800).length;
        const baseNDVI = data.features.reduce((s, f)=>s + f.properties.NDVI, 0) / data.features.length;
        return [
            {
                year: 2024,
                avgOSI: Math.round(baseOSI),
                criticalZones: baseCrit,
                co2: 0,
                ndvi: parseFloat(baseNDVI.toFixed(4))
            },
            ...simulationSnapshots.map((s)=>({
                    year: s.year,
                    avgOSI: Math.round(s.avgOSI),
                    criticalZones: s.criticalZones,
                    co2: s.co2AbsorbedCumulative,
                    ndvi: s.avgNDVI
                }))
        ];
    }, [
        data,
        simulationSnapshots
    ]);
    const snap = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>simulationSnapshots?.find((s)=>s.year === simulationYear) || null, [
        simulationSnapshots,
        simulationYear
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "panel",
        style: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            border: '1px solid rgba(179,136,255,0.1)'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    padding: '14px 18px',
                    borderBottom: '1px solid var(--border)',
                    flexShrink: 0
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            style: {
                                fontSize: 18
                            },
                            children: "🔮"
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        fontSize: 15,
                                        fontWeight: 700
                                    },
                                    children: "4-Year Impact Simulator"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                    lineNumber: 56,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-3",
                                    style: {
                                        fontSize: 11,
                                        marginTop: 1
                                    },
                                    children: "Projecting environmental recovery through 2028"
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                    lineNumber: 57,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                            lineNumber: 55,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                    lineNumber: 53,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    minHeight: 0,
                    overflowY: 'auto',
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20
                },
                children: [
                    !simulationSnapshots && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 16
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(179,136,255,0.06)',
                                    border: '1px solid rgba(179,136,255,0.15)',
                                    borderRadius: 12,
                                    padding: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: 'var(--purple)',
                                            marginBottom: 12,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 6
                                        },
                                        children: "🧬 Logistic Growth Model"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 68,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: '1fr 1fr',
                                            gap: 8
                                        },
                                        children: [
                                            {
                                                icon: '📈',
                                                title: 'NDVI rises',
                                                desc: 'More canopy cover',
                                                color: 'var(--green)'
                                            },
                                            {
                                                icon: '☁️',
                                                title: 'AOD drops',
                                                desc: 'Trees filter particles',
                                                color: 'var(--cyan)'
                                            },
                                            {
                                                icon: '📉',
                                                title: 'OSI falls',
                                                desc: 'Oxygen stress reduces',
                                                color: 'var(--purple)'
                                            },
                                            {
                                                icon: '🌿',
                                                title: 'CO₂ captured',
                                                desc: 'Cumulative sequestration',
                                                color: '#84cc16'
                                            }
                                        ].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card",
                                                style: {
                                                    padding: 12
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 18,
                                                            marginBottom: 6
                                                        },
                                                        children: m.icon
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 79,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 13,
                                                            fontWeight: 700,
                                                            color: m.color,
                                                            marginBottom: 2
                                                        },
                                                        children: m.title
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 80,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 11
                                                        },
                                                        children: m.desc
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 81,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, m.title, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 78,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 71,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 67,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].button, {
                                whileHover: optimizationResult ? {
                                    scale: 1.01
                                } : {},
                                whileTap: optimizationResult ? {
                                    scale: .99
                                } : {},
                                onClick: run,
                                disabled: !optimizationResult,
                                className: "btn btn-purple",
                                style: {
                                    width: '100%',
                                    padding: '13px 0',
                                    fontSize: 13
                                },
                                children: optimizationResult ? '🔮 Simulate 2025–2028 Impact' : '⏳ Run Budget Optimizer first'
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 87,
                                columnNumber: 13
                            }, this),
                            !optimizationResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-3",
                                style: {
                                    fontSize: 11,
                                    textAlign: 'center'
                                },
                                children: "Pipeline: 🌱 Survival AI → 💰 Optimizer → 🔮 Simulator"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 93,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                        lineNumber: 66,
                        columnNumber: 11
                    }, this),
                    simulationSnapshots && improvement && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                        initial: {
                            opacity: 0,
                            y: 12
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        style: {
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 20
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            marginBottom: 10
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "label",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "Viewing Year"
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 107,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "mono display",
                                                style: {
                                                    fontSize: 24,
                                                    fontWeight: 800,
                                                    color: 'var(--purple)'
                                                },
                                                children: simulationYear
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 108,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 106,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'flex',
                                            gap: 6
                                        },
                                        children: [
                                            2025,
                                            2026,
                                            2027,
                                            2028
                                        ].map((yr)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setSimulationYear(yr),
                                                style: {
                                                    flex: 1,
                                                    padding: '9px 0',
                                                    borderRadius: 8,
                                                    border: '1px solid',
                                                    borderColor: simulationYear === yr ? 'rgba(179,136,255,0.4)' : 'var(--border)',
                                                    background: simulationYear === yr ? 'rgba(179,136,255,0.15)' : 'rgba(0,0,0,0.3)',
                                                    color: simulationYear === yr ? 'var(--purple)' : 'var(--text-3)',
                                                    fontSize: 13,
                                                    fontWeight: 700,
                                                    fontFamily: 'monospace',
                                                    cursor: 'pointer',
                                                    transition: 'all .2s',
                                                    boxShadow: simulationYear === yr ? '0 0 12px rgba(179,136,255,0.15)' : 'none'
                                                },
                                                children: yr
                                            }, yr, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 112,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 110,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 105,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'linear-gradient(135deg, rgba(255,89,131,0.05), rgba(0,245,157,0.05))',
                                    border: '1px solid var(--border)',
                                    borderRadius: 12,
                                    padding: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "label",
                                        style: {
                                            textAlign: 'center',
                                            marginBottom: 12
                                        },
                                        children: [
                                            "2024 Baseline → ",
                                            improvement.finalYear,
                                            " Projected"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 128,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(3,1fr)',
                                            gap: 12,
                                            textAlign: 'center'
                                        },
                                        children: [
                                            {
                                                label: 'OSI Change',
                                                value: `−${improvement.osiReduction}`,
                                                sub: `${improvement.osiReductionPercent}% ↓`,
                                                color: 'var(--green)'
                                            },
                                            {
                                                label: 'Critical Zones',
                                                value: `−${improvement.criticalZoneReduction}`,
                                                sub: 'eliminated',
                                                color: 'var(--cyan)'
                                            },
                                            {
                                                label: 'CO₂ Total',
                                                value: `${improvement.totalCO2}t`,
                                                sub: 'cumulative',
                                                color: 'var(--blue)'
                                            }
                                        ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 11,
                                                            marginBottom: 4
                                                        },
                                                        children: s.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 138,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono display",
                                                        style: {
                                                            fontSize: 26,
                                                            fontWeight: 900,
                                                            lineHeight: 1,
                                                            color: s.color
                                                        },
                                                        children: s.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 139,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            fontSize: 11,
                                                            marginTop: 4,
                                                            color: `${s.color}80`
                                                        },
                                                        children: s.sub
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 140,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, s.label, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 137,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 131,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 126,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            marginBottom: 3
                                        },
                                        children: "Avg OSI Over Time"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 148,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11,
                                            marginBottom: 10
                                        },
                                        children: "Lower = less stress = healthier city"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 149,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                        width: "100%",
                                        height: 120,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$AreaChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AreaChart"], {
                                            data: chartData,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                                        id: "g1",
                                                        x1: "0",
                                                        y1: "0",
                                                        x2: "0",
                                                        y2: "1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "5%",
                                                                stopColor: "#b388ff",
                                                                stopOpacity: 0.3
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                                lineNumber: 154,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                                                offset: "95%",
                                                                stopColor: "#b388ff",
                                                                stopOpacity: 0
                                                            }, void 0, false, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                                lineNumber: 155,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 153,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 152,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                    strokeDasharray: "3 3"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 158,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                    dataKey: "year",
                                                    fontSize: 10,
                                                    tick: {
                                                        fill: 'var(--text-3)',
                                                        fontFamily: 'monospace'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 159,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                                                    fontSize: 10,
                                                    tick: {
                                                        fill: 'var(--text-3)'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 160,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                    content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TT, {}, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 161,
                                                        columnNumber: 37
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 161,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Area$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Area"], {
                                                    type: "monotone",
                                                    dataKey: "avgOSI",
                                                    stroke: "#b388ff",
                                                    fill: "url(#g1)",
                                                    strokeWidth: 2.5,
                                                    dot: {
                                                        fill: '#b388ff',
                                                        r: 4
                                                    },
                                                    name: "Avg OSI"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 162,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                            lineNumber: 151,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 150,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 147,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            marginBottom: 3
                                        },
                                        children: "Cumulative CO₂ Absorbed"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 170,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-3",
                                        style: {
                                            fontSize: 11,
                                            marginBottom: 10
                                        },
                                        children: "Tonnes of carbon sequestered by growing trees"
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 171,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$ResponsiveContainer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ResponsiveContainer"], {
                                        width: "100%",
                                        height: 100,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$chart$2f$LineChart$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LineChart"], {
                                            data: chartData,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$CartesianGrid$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["CartesianGrid"], {
                                                    strokeDasharray: "3 3"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 174,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$XAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["XAxis"], {
                                                    dataKey: "year",
                                                    fontSize: 10,
                                                    tick: {
                                                        fill: 'var(--text-3)',
                                                        fontFamily: 'monospace'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 175,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$YAxis$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["YAxis"], {
                                                    fontSize: 10,
                                                    tick: {
                                                        fill: 'var(--text-3)'
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$component$2f$Tooltip$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Tooltip"], {
                                                    content: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TT, {}, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 177,
                                                        columnNumber: 37
                                                    }, void 0)
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 177,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$recharts$2f$es6$2f$cartesian$2f$Line$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Line"], {
                                                    type: "monotone",
                                                    dataKey: "co2",
                                                    stroke: "var(--blue)",
                                                    strokeWidth: 2.5,
                                                    dot: {
                                                        fill: 'var(--blue)',
                                                        r: 4,
                                                        stroke: 'rgba(68,138,255,0.4)',
                                                        strokeWidth: 4
                                                    },
                                                    name: "CO₂ (t)"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                    lineNumber: 178,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                            lineNumber: 173,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 172,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 169,
                                columnNumber: 13
                            }, this),
                            snap && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    background: 'rgba(179,136,255,0.06)',
                                    border: '1px solid rgba(179,136,255,0.15)',
                                    borderRadius: 12,
                                    padding: 16
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            fontSize: 13,
                                            fontWeight: 700,
                                            color: 'var(--purple)',
                                            marginBottom: 12,
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: 6
                                        },
                                        children: [
                                            "📊 ",
                                            simulationYear,
                                            " Detailed Snapshot"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 187,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        style: {
                                            display: 'grid',
                                            gridTemplateColumns: 'repeat(3,1fr)',
                                            gap: 8
                                        },
                                        children: [
                                            {
                                                label: 'Avg OSI',
                                                value: String(snap.avgOSI),
                                                color: 'var(--purple)'
                                            },
                                            {
                                                label: 'Critical',
                                                value: String(snap.criticalZones),
                                                color: 'var(--red)'
                                            },
                                            {
                                                label: 'High Risk',
                                                value: String(snap.highRiskZones),
                                                color: 'var(--amber)'
                                            },
                                            {
                                                label: 'Avg NDVI',
                                                value: String(snap.avgNDVI),
                                                color: 'var(--green)'
                                            },
                                            {
                                                label: 'CO₂ Total',
                                                value: `${snap.co2AbsorbedCumulative}t`,
                                                color: 'var(--blue)'
                                            },
                                            {
                                                label: 'O₂ Total',
                                                value: `${snap.oxygenGenerated}t`,
                                                color: 'var(--cyan)'
                                            }
                                        ].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "card",
                                                style: {
                                                    padding: '10px 8px',
                                                    textAlign: 'center',
                                                    borderColor: `${s.color}15`
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 10,
                                                            marginBottom: 4
                                                        },
                                                        children: s.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 200,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mono",
                                                        style: {
                                                            fontSize: 14,
                                                            fontWeight: 800,
                                                            color: s.color
                                                        },
                                                        children: s.value
                                                    }, void 0, false, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                        lineNumber: 201,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, s.label, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                                lineNumber: 199,
                                                columnNumber: 21
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                        lineNumber: 190,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 186,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: ()=>setSimulationSnapshots(null),
                                style: {
                                    width: '100%',
                                    padding: '10px 0',
                                    borderRadius: 10,
                                    background: 'rgba(0,0,0,0.3)',
                                    border: '1px solid var(--border)',
                                    color: 'var(--text-3)',
                                    fontSize: 12,
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all .2s'
                                },
                                onMouseEnter: (e)=>e.target.style.color = 'var(--text-2)',
                                onMouseLeave: (e)=>e.target.style.color = 'var(--text-3)',
                                children: "🔄 Reset & Re-simulate"
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                                lineNumber: 209,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                        lineNumber: 102,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
                lineNumber: 62,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
}),
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>UODPDashboard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/render/components/motion/proxy.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/framer-motion/dist/es/components/AnimatePresence/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$TimeControl$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TimeControl.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$Map2D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map2D.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$Map3D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/Map3D.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$AnalyticsPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/AnalyticsPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$TreeSurvivalPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/TreeSurvivalPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$BudgetPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/BudgetPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$SimulationPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/SimulationPanel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/store/appStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/utils/dataProcessor.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
;
;
;
;
const TABS = [
    {
        id: 'osi',
        label: 'Stress Map',
        icon: '🌫️',
        color: '#00e5ff',
        tagClass: 'tag-cyan',
        desc: 'Satellite O₂ stress index across Delhi NCR'
    },
    {
        id: 'survival',
        label: 'Survival AI',
        icon: '🌱',
        color: '#00f59d',
        tagClass: 'tag-green',
        desc: 'AI-predicted sapling survival probability per grid'
    },
    {
        id: 'budget',
        label: 'Optimizer',
        icon: '💰',
        color: '#ffc107',
        tagClass: 'tag-amber',
        desc: 'Greedy knapsack: max-impact grids within budget'
    },
    {
        id: 'roi',
        label: 'ROI Engine',
        icon: '📊',
        color: '#448aff',
        tagClass: 'tag-cyan',
        desc: 'CO₂, O₂ & OSI return per ₹ invested'
    },
    {
        id: 'simulation',
        label: 'Simulator',
        icon: '🔮',
        color: '#b388ff',
        tagClass: 'tag-purple',
        desc: 'Logistic growth model projecting impact to 2028'
    }
];
function UODPDashboard() {
    const [yearlyData, setYearlyData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [currentData, setCurrentData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [prevData, setPrevData] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [error, setError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [videoReady, setVideoReady] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const { selectedYear, mode, viewMode, activeEngine, setActiveEngine, optimizationResult, setLoading: setStoreLoading, setError: setStoreError } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"])();
    /* ── Data loading ── */ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        (async ()=>{
            try {
                setLoading(true);
                setStoreLoading(true);
                setError(null);
                setStoreError(null);
                console.log('🔄 Fetching data from backend...');
                // Fetch from backend API
                const response = await fetch('http://localhost:8080/api/zones');
                console.log('📡 Response status:', response.status);
                if (!response.ok) throw new Error('Failed to fetch zones');
                const zones = await response.json();
                console.log('📊 Raw zones data:', zones);
                console.log('📊 Number of zones:', zones.length);
                // Convert zones to GeoJSON format (minimal conversion to maintain compatibility)
                const geoJSONData = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$utils$2f$dataProcessor$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DataProcessor"].convertZonesToGeoJSON(zones);
                console.log('🗺️ GeoJSON data:', geoJSONData);
                console.log('🗺️ Number of features:', geoJSONData.features.length);
                const loaded = {
                    2023: geoJSONData,
                    2024: geoJSONData // Use same data for prediction year
                };
                console.log('📅 Yearly data loaded:', Object.keys(loaded));
                setYearlyData(loaded);
                const init = mode === 'forecast' ? 2024 : 2023;
                if (loaded[init]) {
                    setCurrentData(loaded[init]);
                    if (mode === 'historical' && loaded[init - 1]) setPrevData(loaded[init - 1]);
                }
                console.log('✅ Data loading complete!');
            } catch (e) {
                const msg = e instanceof Error ? e.message : 'Failed to load data';
                console.error('❌ Data loading error:', e);
                setError(msg);
                setStoreError(msg);
            } finally{
                setLoading(false);
                setStoreLoading(false);
            }
        })();
    }, [
        mode,
        setStoreLoading,
        setStoreError
    ]);
    const handleYearChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])((year)=>{
        if (yearlyData[year]) {
            setCurrentData(yearlyData[year]);
            setPrevData(mode === 'historical' && yearlyData[year - 1] ? yearlyData[year - 1] : null);
        }
    }, [
        yearlyData,
        mode
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        handleYearChange(mode === 'forecast' ? 2024 : selectedYear);
    }, [
        selectedYear,
        mode,
        handleYearChange
    ]);
    /* ── Top urgent grids ── */ const urgentGrids = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!currentData?.features) return [];
        return currentData.features.filter((f)=>f.properties?.OSI >= 780).sort((a, b)=>(b.properties.OSI || 0) - (a.properties.OSI || 0)).slice(0, 8).map((f, i)=>{
            const coords = f.geometry.coordinates[0];
            const lng = coords.reduce((s, c)=>s + (c[0] || 0), 0) / coords.length;
            const lat = coords.reduce((s, c)=>s + (c[1] || 0), 0) / coords.length;
            const osi = mode === 'forecast' ? f.properties.Predicted_OSI_2024 || f.properties.OSI : f.properties.OSI;
            return {
                rank: i + 1,
                lat,
                lng,
                osi,
                ndvi: f.properties.NDVI,
                aod: f.properties.AOD,
                risk: osi >= 800 ? 'Critical' : 'High'
            };
        });
    }, [
        currentData,
        mode
    ]);
    const activeTab = TABS.find((t)=>t.id === activeEngine);
    /* ── Right panel ── */ const RightPanel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCallback"])(()=>{
        if (!currentData) return null;
        if (activeEngine === 'survival') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$TreeSurvivalPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            data: currentData
        }, void 0, false, {
            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
            lineNumber: 115,
            columnNumber: 46
        }, this);
        if (activeEngine === 'budget' || activeEngine === 'roi') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$BudgetPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            data: currentData
        }, void 0, false, {
            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
            lineNumber: 116,
            columnNumber: 69
        }, this);
        if (activeEngine === 'simulation') return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$SimulationPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            data: currentData
        }, void 0, false, {
            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
            lineNumber: 117,
            columnNumber: 47
        }, this);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$AnalyticsPanel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
            data: currentData,
            selectedYear: selectedYear,
            previousYearData: prevData || undefined,
            mode: mode
        }, void 0, false, {
            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
            lineNumber: 118,
            columnNumber: 12
        }, this);
    }, [
        currentData,
        activeEngine,
        selectedYear,
        prevData,
        mode
    ]);
    /* ── Loading ── */ if (loading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            height: '100vh',
            background: '#080d18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 24
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'relative',
                    width: 96,
                    height: 96
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "spin-cw",
                        style: {
                            position: 'absolute',
                            inset: 0,
                            border: '2px solid transparent',
                            borderTopColor: '#00e5ff',
                            borderRadius: '50%'
                        }
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 125,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "spin-ccw",
                        style: {
                            position: 'absolute',
                            inset: 10,
                            border: '2px solid transparent',
                            borderTopColor: '#00f59d',
                            borderRadius: '50%'
                        }
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            position: 'absolute',
                            inset: 20,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 28
                        },
                        children: "🌍"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 124,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    textAlign: 'center'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "display gradient-cyan",
                        style: {
                            fontSize: 28,
                            fontWeight: 800,
                            marginBottom: 8
                        },
                        children: "UODP 2.0"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 130,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "label",
                        style: {
                            letterSpacing: '0.2em'
                        },
                        children: "Loading satellite telemetry…"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 131,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 6,
                            marginTop: 16
                        },
                        children: [
                            0,
                            1,
                            2,
                            3,
                            4
                        ].map((i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "breathe",
                                style: {
                                    width: 6,
                                    height: 6,
                                    borderRadius: '50%',
                                    background: '#00e5ff',
                                    animationDelay: `${i * 0.2}s`
                                }
                            }, i, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                lineNumber: 134,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 132,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 129,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
        lineNumber: 123,
        columnNumber: 5
    }, this);
    /* ── Error ── */ if (error) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            height: '100vh',
            background: '#080d18',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "panel",
            style: {
                padding: 32,
                maxWidth: 360,
                textAlign: 'center'
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: 40,
                        marginBottom: 16
                    },
                    children: "⚠️"
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        fontSize: 18,
                        fontWeight: 700,
                        color: 'var(--red)',
                        marginBottom: 8
                    },
                    children: "Data Load Failed"
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 146,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "text-2",
                    style: {
                        fontSize: 13,
                        marginBottom: 20
                    },
                    children: error
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 147,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    className: "btn btn-cyan",
                    onClick: ()=>window.location.reload(),
                    children: "Retry"
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 148,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
            lineNumber: 144,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
        lineNumber: 143,
        columnNumber: 5
    }, this);
    /* ── MAIN ── */ return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        style: {
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg)',
            overflow: 'hidden',
            position: 'relative'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                autoPlay: true,
                muted: true,
                loop: true,
                playsInline: true,
                onCanPlay: ()=>setVideoReady(true),
                style: {
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: videoReady ? 0.06 : 0,
                    transition: 'opacity 2s ease',
                    pointerEvents: 'none',
                    zIndex: 0
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("source", {
                    src: "/bg-video.mp4",
                    type: "video/mp4"
                }, void 0, false, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 161,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 158,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid-bg",
                style: {
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    pointerEvents: 'none'
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 165,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "scan-line",
                style: {
                    position: 'absolute',
                    left: 0,
                    right: 0,
                    height: 2,
                    zIndex: 5,
                    pointerEvents: 'none',
                    background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.4), rgba(0,245,157,0.3), transparent)'
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 168,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: 500,
                    height: 500,
                    pointerEvents: 'none',
                    zIndex: 0,
                    background: 'radial-gradient(ellipse at top right, rgba(0,229,255,0.04), transparent 60%)'
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 174,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: 400,
                    height: 400,
                    pointerEvents: 'none',
                    zIndex: 0,
                    background: 'radial-gradient(ellipse at bottom left, rgba(179,136,255,0.04), transparent 60%)'
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 176,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    zIndex: 10,
                    background: 'linear-gradient(90deg, transparent, #00e5ff, #00f59d, transparent)',
                    opacity: 0.5
                }
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 180,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                style: {
                    flexShrink: 0,
                    height: 60,
                    position: 'relative',
                    zIndex: 20,
                    background: 'rgba(8,13,24,0.94)',
                    backdropFilter: 'blur(24px)',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'stretch'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    style: {
                        maxWidth: 1920,
                        width: '100%',
                        margin: '0 auto',
                        padding: '0 20px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 20
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                flexShrink: 0
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        position: 'relative',
                                        width: 36,
                                        height: 36
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "spin-cw",
                                            style: {
                                                position: 'absolute',
                                                inset: 0,
                                                border: '1.5px solid transparent',
                                                borderTopColor: '#00e5ff',
                                                borderRadius: '50%'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 195,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                position: 'absolute',
                                                inset: 4,
                                                background: 'rgba(0,229,255,0.08)',
                                                border: '1px solid rgba(0,229,255,0.2)',
                                                borderRadius: '50%',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                fontSize: 14
                                            },
                                            children: "🛰️"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 197,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 194,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "display gradient-cyan",
                                            style: {
                                                fontSize: 15,
                                                fontWeight: 800,
                                                lineHeight: 1
                                            },
                                            children: "Urban Climate Intelligence"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 202,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mono text-3",
                                            style: {
                                                fontSize: 10,
                                                letterSpacing: '0.18em',
                                                marginTop: 2
                                            },
                                            children: "UODP 2.0 · DELHI NCR · 1KM² GRID"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 205,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 201,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                            lineNumber: 193,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                alignItems: 'center',
                                gap: 4,
                                background: 'rgba(0,0,0,0.5)',
                                border: '1px solid var(--border)',
                                borderRadius: 12,
                                padding: 4
                            },
                            children: TABS.map((tab)=>{
                                const isActive = activeEngine === tab.id;
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setActiveEngine(tab.id),
                                    title: tab.desc,
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        padding: '7px 14px',
                                        borderRadius: 8,
                                        border: 'none',
                                        cursor: 'pointer',
                                        fontSize: 13,
                                        fontWeight: 600,
                                        transition: 'all .2s',
                                        background: isActive ? `rgba(${tab.color === '#00e5ff' ? '0,229,255' : tab.color === '#00f59d' ? '0,245,157' : tab.color === '#ffc107' ? '255,193,7' : tab.color === '#448aff' ? '68,138,255' : '179,136,255'},0.18)` : 'transparent',
                                        border: isActive ? `1px solid rgba(${tab.color === '#00e5ff' ? '0,229,255' : tab.color === '#00f59d' ? '0,245,157' : tab.color === '#ffc107' ? '255,193,7' : tab.color === '#448aff' ? '68,138,255' : '179,136,255'},0.35)` : '1px solid transparent',
                                        color: isActive ? tab.color : 'var(--text-3)',
                                        boxShadow: isActive ? `0 0 16px rgba(${tab.color === '#00e5ff' ? '0,229,255' : tab.color === '#00f59d' ? '0,245,157' : tab.color === '#ffc107' ? '255,193,7' : tab.color === '#448aff' ? '68,138,255' : '179,136,255'},0.15)` : 'none'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 14
                                            },
                                            children: tab.icon
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 227,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                display: 'none'
                                            },
                                            className: "xl:inline",
                                            children: tab.label
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 228,
                                            columnNumber: 19
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                display: 'inline'
                                            },
                                            children: tab.label
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 229,
                                            columnNumber: 19
                                        }, this)
                                    ]
                                }, tab.id, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 217,
                                    columnNumber: 17
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                            lineNumber: 212,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: 'flex',
                                alignItems: 'center',
                                gap: 16,
                                flexShrink: 0
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 6,
                                        padding: '5px 12px',
                                        borderRadius: 20,
                                        background: 'var(--green-a10)',
                                        border: '1px solid var(--green-a20)'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "breathe",
                                            style: {
                                                width: 7,
                                                height: 7,
                                                borderRadius: '50%',
                                                background: 'var(--green)'
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 240,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            style: {
                                                fontSize: 11,
                                                fontWeight: 700,
                                                letterSpacing: '0.12em',
                                                color: 'var(--green)'
                                            },
                                            children: "LIVE"
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 241,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 238,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        textAlign: 'right'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "display",
                                            style: {
                                                fontSize: 20,
                                                fontWeight: 800,
                                                color: 'var(--text-1)',
                                                lineHeight: 1
                                            },
                                            children: [
                                                selectedYear,
                                                mode === 'forecast' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "tag tag-purple",
                                                    style: {
                                                        fontSize: 10,
                                                        marginLeft: 8,
                                                        verticalAlign: 'middle'
                                                    },
                                                    children: "AI"
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 248,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 245,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "mono text-3",
                                            style: {
                                                fontSize: 10,
                                                marginTop: 2
                                            },
                                            children: [
                                                currentData?.features.length || 0,
                                                " grids loaded"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 251,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 244,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                            lineNumber: 236,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                    lineNumber: 189,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 184,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flexShrink: 0,
                    height: 36,
                    position: 'relative',
                    zIndex: 15,
                    background: 'rgba(6,11,22,0.8)',
                    borderBottom: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 20px',
                    gap: 12
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            fontSize: 14
                        },
                        children: activeTab.icon
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 263,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-2",
                        style: {
                            fontSize: 12
                        },
                        children: activeTab.desc
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 264,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-3",
                        style: {
                            fontSize: 12
                        },
                        children: "·"
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 265,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "text-3",
                        style: {
                            fontSize: 12
                        },
                        children: [
                            "Year ",
                            selectedYear,
                            " ",
                            mode === 'forecast' ? '(AI Predicted)' : '(Historical)'
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 266,
                        columnNumber: 9
                    }, this),
                    optimizationResult && (activeEngine === 'budget' || activeEngine === 'roi') && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "tag tag-amber",
                        style: {
                            marginLeft: 'auto'
                        },
                        children: [
                            "✓ ",
                            optimizationResult.selectedGrids.length,
                            " grids · ",
                            optimizationResult.totalTrees.toLocaleString(),
                            " trees"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 270,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 260,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    flex: 1,
                    minHeight: 0,
                    display: 'flex',
                    padding: '12px 16px 12px',
                    gap: 12,
                    position: 'relative',
                    zIndex: 10
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: 272,
                            flexShrink: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 12,
                            minHeight: 0
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                style: {
                                    flexShrink: 0
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$TimeControl$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    onYearChange: handleYearChange
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 285,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                lineNumber: 284,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                children: activeEngine === 'osi' && urgentGrids.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                    initial: {
                                        opacity: 0,
                                        y: 12
                                    },
                                    animate: {
                                        opacity: 1,
                                        y: 0
                                    },
                                    exit: {
                                        opacity: 0,
                                        y: -8
                                    },
                                    style: {
                                        flex: 1,
                                        minHeight: 0,
                                        display: 'flex',
                                        flexDirection: 'column'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "panel",
                                        style: {
                                            flex: 1,
                                            minHeight: 0,
                                            display: 'flex',
                                            flexDirection: 'column',
                                            border: '1px solid rgba(255,89,131,0.12)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    padding: '14px 16px 12px',
                                                    borderBottom: '1px solid var(--border)',
                                                    flexShrink: 0
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        style: {
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            justifyContent: 'space-between',
                                                            marginBottom: 4
                                                        },
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: 'flex',
                                                                    alignItems: 'center',
                                                                    gap: 8
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        style: {
                                                                            fontSize: 16
                                                                        },
                                                                        children: "🚨"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 300,
                                                                        columnNumber: 25
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                        style: {
                                                                            fontSize: 14,
                                                                            fontWeight: 700,
                                                                            color: 'var(--text-1)'
                                                                        },
                                                                        children: "Priority Zones"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 301,
                                                                        columnNumber: 25
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                lineNumber: 299,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "tag tag-red",
                                                                style: {
                                                                    fontSize: 10
                                                                },
                                                                children: [
                                                                    "Top ",
                                                                    urgentGrids.length
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                lineNumber: 303,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                        lineNumber: 298,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-3",
                                                        style: {
                                                            fontSize: 11
                                                        },
                                                        children: [
                                                            "Ranked by OSI severity for ",
                                                            selectedYear
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                        lineNumber: 305,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                lineNumber: 297,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                style: {
                                                    flex: 1,
                                                    minHeight: 0,
                                                    overflowY: 'auto',
                                                    padding: '8px 12px',
                                                    display: 'flex',
                                                    flexDirection: 'column',
                                                    gap: 6
                                                },
                                                children: urgentGrids.map((g)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "card",
                                                        style: {
                                                            padding: '10px 12px',
                                                            cursor: 'pointer',
                                                            borderColor: g.risk === 'Critical' ? 'rgba(255,89,131,0.12)' : 'rgba(255,193,7,0.1)'
                                                        },
                                                        onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"].getState().setSelectedPlantationLocation({
                                                                id: `urgent-${g.rank}`,
                                                                coordinates: [
                                                                    g.lng,
                                                                    g.lat
                                                                ],
                                                                priority: g.risk === 'Critical' ? 'urgent' : 'high'
                                                            }),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: 'flex',
                                                                    alignItems: 'flex-start',
                                                                    justifyContent: 'space-between',
                                                                    gap: 8
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            display: 'flex',
                                                                            alignItems: 'center',
                                                                            gap: 8
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                style: {
                                                                                    width: 22,
                                                                                    height: 22,
                                                                                    borderRadius: 6,
                                                                                    flexShrink: 0,
                                                                                    background: g.risk === 'Critical' ? 'var(--red)' : 'var(--amber)',
                                                                                    display: 'flex',
                                                                                    alignItems: 'center',
                                                                                    justifyContent: 'center',
                                                                                    fontSize: 10,
                                                                                    fontWeight: 800,
                                                                                    color: '#000'
                                                                                },
                                                                                children: g.rank
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 318,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "mono",
                                                                                        style: {
                                                                                            fontSize: 12,
                                                                                            fontWeight: 600,
                                                                                            color: 'var(--text-1)',
                                                                                            lineHeight: 1.2
                                                                                        },
                                                                                        children: [
                                                                                            g.lat.toFixed(3),
                                                                                            "°N, ",
                                                                                            g.lng.toFixed(3),
                                                                                            "°E"
                                                                                        ]
                                                                                    }, void 0, true, {
                                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                        lineNumber: 325,
                                                                                        columnNumber: 31
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                        className: "text-3",
                                                                                        style: {
                                                                                            fontSize: 11,
                                                                                            marginTop: 2
                                                                                        },
                                                                                        children: g.lat > 28.7 ? 'North Delhi' : g.lat > 28.6 ? 'Central' : g.lat > 28.5 ? 'South Delhi' : 'New Delhi'
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                        lineNumber: 328,
                                                                                        columnNumber: 31
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 324,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 317,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        style: {
                                                                            textAlign: 'right',
                                                                            flexShrink: 0
                                                                        },
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mono",
                                                                                style: {
                                                                                    fontSize: 15,
                                                                                    fontWeight: 800,
                                                                                    lineHeight: 1,
                                                                                    color: g.risk === 'Critical' ? 'var(--red)' : 'var(--amber)'
                                                                                },
                                                                                children: g.osi.toFixed(0)
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 334,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: `tag ${g.risk === 'Critical' ? 'tag-red' : 'tag-amber'}`,
                                                                                style: {
                                                                                    fontSize: 9,
                                                                                    marginTop: 3,
                                                                                    display: 'inline-flex'
                                                                                },
                                                                                children: g.risk
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 338,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 333,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                lineNumber: 316,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                style: {
                                                                    display: 'grid',
                                                                    gridTemplateColumns: '1fr 1fr',
                                                                    gap: 6,
                                                                    marginTop: 8,
                                                                    paddingTop: 8,
                                                                    borderTop: '1px solid var(--border)'
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "label",
                                                                                style: {
                                                                                    fontSize: 9
                                                                                },
                                                                                children: "NDVI"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 348,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mono text-green",
                                                                                style: {
                                                                                    fontSize: 12,
                                                                                    fontWeight: 700
                                                                                },
                                                                                children: g.ndvi?.toFixed(3) ?? '—'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 349,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 347,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        children: [
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "label",
                                                                                style: {
                                                                                    fontSize: 9
                                                                                },
                                                                                children: "AOD"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 354,
                                                                                columnNumber: 29
                                                                            }, this),
                                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "mono text-amber",
                                                                                style: {
                                                                                    fontSize: 12,
                                                                                    fontWeight: 700
                                                                                },
                                                                                children: g.aod?.toFixed(2) ?? '—'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                                lineNumber: 355,
                                                                                columnNumber: 29
                                                                            }, this)
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                        lineNumber: 353,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                                lineNumber: 345,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, g.rank, true, {
                                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                        lineNumber: 310,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                lineNumber: 308,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                        lineNumber: 294,
                                        columnNumber: 17
                                    }, this)
                                }, "priority", false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 291,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                lineNumber: 289,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 281,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            flex: 1,
                            minWidth: 0,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "panel",
                            style: {
                                flex: 1,
                                minHeight: 0,
                                display: 'flex',
                                flexDirection: 'column',
                                overflow: 'hidden'
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flexShrink: 0,
                                        padding: '12px 16px',
                                        borderBottom: '1px solid var(--border)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between'
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: 10
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        position: 'relative',
                                                        width: 10,
                                                        height: 10
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "breathe",
                                                            style: {
                                                                position: 'absolute',
                                                                inset: 0,
                                                                borderRadius: '50%',
                                                                background: 'var(--cyan)',
                                                                opacity: 0.5
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                            lineNumber: 377,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                position: 'absolute',
                                                                inset: 2,
                                                                borderRadius: '50%',
                                                                background: 'var(--cyan)'
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                            lineNumber: 378,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 376,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    style: {
                                                        fontSize: 14,
                                                        fontWeight: 600,
                                                        color: 'var(--text-2)'
                                                    },
                                                    children: viewMode === '2d' ? '2D Topographic View' : '3D Spatial Globe'
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 380,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "mono text-3",
                                                    style: {
                                                        fontSize: 11
                                                    },
                                                    children: [
                                                        "· ",
                                                        selectedYear
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 383,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 375,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                display: 'flex',
                                                background: 'rgba(0,0,0,0.5)',
                                                border: '1px solid var(--border)',
                                                borderRadius: 8,
                                                padding: 3,
                                                gap: 3
                                            },
                                            children: [
                                                '2d',
                                                '3d'
                                            ].map((v)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    onClick: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$store$2f$appStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useAppStore"].getState().setViewMode(v),
                                                    style: {
                                                        padding: '6px 16px',
                                                        borderRadius: 6,
                                                        border: 'none',
                                                        cursor: 'pointer',
                                                        fontSize: 12,
                                                        fontWeight: 700,
                                                        background: viewMode === v ? v === '2d' ? 'rgba(0,229,255,0.2)' : 'rgba(179,136,255,0.2)' : 'transparent',
                                                        color: viewMode === v ? v === '2d' ? 'var(--cyan)' : 'var(--purple)' : 'var(--text-3)',
                                                        border: viewMode === v ? `1px solid ${v === '2d' ? 'rgba(0,229,255,0.35)' : 'rgba(179,136,255,0.35)'}` : '1px solid transparent',
                                                        transition: 'all .2s'
                                                    },
                                                    children: v === '2d' ? '2D Map' : '3D Globe'
                                                }, v, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 389,
                                                    columnNumber: 19
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                            lineNumber: 386,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 373,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: 1,
                                        minHeight: 0,
                                        overflow: 'hidden'
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                                        mode: "wait",
                                        children: [
                                            viewMode === '2d' && currentData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                initial: {
                                                    opacity: 0
                                                },
                                                animate: {
                                                    opacity: 1
                                                },
                                                exit: {
                                                    opacity: 0
                                                },
                                                style: {
                                                    height: '100%'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$Map2D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    data: currentData,
                                                    selectedYear: selectedYear,
                                                    mode: mode
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 405,
                                                    columnNumber: 21
                                                }, this)
                                            }, "2d", false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                lineNumber: 404,
                                                columnNumber: 19
                                            }, this),
                                            viewMode === '3d' && currentData && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                                initial: {
                                                    opacity: 0
                                                },
                                                animate: {
                                                    opacity: 1
                                                },
                                                exit: {
                                                    opacity: 0
                                                },
                                                style: {
                                                    height: '100%'
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$src$2f$components$2f$Map3D$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                    data: currentData,
                                                    selectedYear: selectedYear,
                                                    mode: mode
                                                }, void 0, false, {
                                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                    lineNumber: 410,
                                                    columnNumber: 21
                                                }, this)
                                            }, "3d", false, {
                                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                                lineNumber: 409,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                        lineNumber: 402,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 401,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                            lineNumber: 371,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 370,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            width: 320,
                            flexShrink: 0,
                            minHeight: 0,
                            display: 'flex',
                            flexDirection: 'column'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$components$2f$AnimatePresence$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AnimatePresence"], {
                            mode: "wait",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$framer$2d$motion$2f$dist$2f$es$2f$render$2f$components$2f$motion$2f$proxy$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["motion"].div, {
                                initial: {
                                    opacity: 0,
                                    x: 16
                                },
                                animate: {
                                    opacity: 1,
                                    x: 0
                                },
                                exit: {
                                    opacity: 0,
                                    x: 16
                                },
                                transition: {
                                    duration: 0.22
                                },
                                style: {
                                    flex: 1,
                                    minHeight: 0,
                                    display: 'flex',
                                    flexDirection: 'column'
                                },
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(RightPanel, {}, void 0, false, {
                                    fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                    lineNumber: 425,
                                    columnNumber: 15
                                }, this)
                            }, activeEngine, false, {
                                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                                lineNumber: 421,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                            lineNumber: 420,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                        lineNumber: 419,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
                lineNumber: 277,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/src/components/UODPDashboard.tsx",
        lineNumber: 155,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__e57d312c._.js.map