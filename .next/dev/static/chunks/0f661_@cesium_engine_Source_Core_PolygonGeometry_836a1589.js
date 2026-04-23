(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/PolygonGeometry.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ArcType.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingRectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/BoundingRectangle.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/BoundingSphere.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian2.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartographic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Check.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ComponentDatatype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Frozen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Frozen.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/defined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/DeveloperError.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Ellipsoid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EllipsoidTangentPlane.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Geometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Geometry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeometryAttribute.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryInstance$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeometryInstance.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryOffsetAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeometryOffsetAttribute.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeometryPipeline.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IndexDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/IndexDatatype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Math.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Matrix3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/PolygonGeometryLibrary.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/PolygonPipeline.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Quaternion.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Rectangle.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Stereographic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/VertexFormat.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$WindingOrder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/WindingOrder.js [app-client] (ecmascript)");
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
;
;
;
;
const scratchCarto1 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCarto2 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function adjustPosHeightsForNormal(position, p1, p2, ellipsoid) {
    const carto1 = ellipsoid.cartesianToCartographic(position, scratchCarto1);
    const height = carto1.height;
    const p1Carto = ellipsoid.cartesianToCartographic(p1, scratchCarto2);
    p1Carto.height = height;
    ellipsoid.cartographicToCartesian(p1Carto, p1);
    const p2Carto = ellipsoid.cartesianToCartographic(p2, scratchCarto2);
    p2Carto.height = height - 100;
    ellipsoid.cartographicToCartesian(p2Carto, p2);
}
const scratchBoundingRectangle = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingRectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPosition = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchNormal = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchTangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchBitangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const p1Scratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const p2Scratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
let scratchPerPosNormal = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
let scratchPerPosTangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
let scratchPerPosBitangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const appendTextureCoordinatesOrigin = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const appendTextureCoordinatesCartesian2 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const appendTextureCoordinatesCartesian3 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const appendTextureCoordinatesQuaternion = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const appendTextureCoordinatesMatrix3 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const tangentMatrixScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function computeAttributes(options) {
    const vertexFormat = options.vertexFormat;
    const geometry = options.geometry;
    const shadowVolume = options.shadowVolume;
    const flatPositions = geometry.attributes.position.values;
    const flatTexcoords = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(geometry.attributes.st) ? geometry.attributes.st.values : undefined;
    let length = flatPositions.length;
    const wall = options.wall;
    const top = options.top || wall;
    const bottom = options.bottom || wall;
    if (vertexFormat.st || vertexFormat.normal || vertexFormat.tangent || vertexFormat.bitangent || shadowVolume) {
        // PERFORMANCE_IDEA: Compute before subdivision, then just interpolate during subdivision.
        // PERFORMANCE_IDEA: Compute with createGeometryFromPositions() for fast path when there's no holes.
        const boundingRectangle = options.boundingRectangle;
        const rotationAxis = options.rotationAxis;
        const projectTo2d = options.projectTo2d;
        const ellipsoid = options.ellipsoid;
        const stRotation = options.stRotation;
        const perPositionHeight = options.perPositionHeight;
        const origin = appendTextureCoordinatesOrigin;
        origin.x = boundingRectangle.x;
        origin.y = boundingRectangle.y;
        const textureCoordinates = vertexFormat.st ? new Float32Array(2 * (length / 3)) : undefined;
        let normals;
        if (vertexFormat.normal) {
            if (perPositionHeight && top && !wall) {
                normals = geometry.attributes.normal.values;
            } else {
                normals = new Float32Array(length);
            }
        }
        const tangents = vertexFormat.tangent ? new Float32Array(length) : undefined;
        const bitangents = vertexFormat.bitangent ? new Float32Array(length) : undefined;
        const extrudeNormals = shadowVolume ? new Float32Array(length) : undefined;
        let textureCoordIndex = 0;
        let attrIndex = 0;
        let normal = scratchNormal;
        let tangent = scratchTangent;
        let bitangent = scratchBitangent;
        let recomputeNormal = true;
        let textureMatrix = appendTextureCoordinatesMatrix3;
        let tangentRotationMatrix = tangentMatrixScratch;
        if (stRotation !== 0.0) {
            let rotation = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromAxisAngle(rotationAxis, stRotation, appendTextureCoordinatesQuaternion);
            textureMatrix = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromQuaternion(rotation, textureMatrix);
            rotation = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromAxisAngle(rotationAxis, -stRotation, appendTextureCoordinatesQuaternion);
            tangentRotationMatrix = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromQuaternion(rotation, tangentRotationMatrix);
        } else {
            textureMatrix = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].IDENTITY, textureMatrix);
            tangentRotationMatrix = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].IDENTITY, tangentRotationMatrix);
        }
        let bottomOffset = 0;
        let bottomOffset2 = 0;
        if (top && bottom) {
            bottomOffset = length / 2;
            bottomOffset2 = length / 3;
            length /= 2;
        }
        for(let i = 0; i < length; i += 3){
            const position = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromArray(flatPositions, i, appendTextureCoordinatesCartesian3);
            if (vertexFormat.st) {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(flatTexcoords)) {
                    let p = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByVector(textureMatrix, position, scratchPosition);
                    p = ellipsoid.scaleToGeodeticSurface(p, p);
                    const st = projectTo2d([
                        p
                    ], appendTextureCoordinatesCartesian2)[0];
                    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(st, origin, st);
                    const stx = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clamp(st.x / boundingRectangle.width, 0, 1);
                    const sty = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clamp(st.y / boundingRectangle.height, 0, 1);
                    if (bottom) {
                        textureCoordinates[textureCoordIndex + bottomOffset2] = stx;
                        textureCoordinates[textureCoordIndex + 1 + bottomOffset2] = sty;
                    }
                    if (top) {
                        textureCoordinates[textureCoordIndex] = stx;
                        textureCoordinates[textureCoordIndex + 1] = sty;
                    }
                    textureCoordIndex += 2;
                }
            }
            if (vertexFormat.normal || vertexFormat.tangent || vertexFormat.bitangent || shadowVolume) {
                const attrIndex1 = attrIndex + 1;
                const attrIndex2 = attrIndex + 2;
                if (wall) {
                    if (i + 3 < length) {
                        const p1 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromArray(flatPositions, i + 3, p1Scratch);
                        if (recomputeNormal) {
                            const p2 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromArray(flatPositions, i + length, p2Scratch);
                            if (perPositionHeight) {
                                adjustPosHeightsForNormal(position, p1, p2, ellipsoid);
                            }
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(p1, position, p1);
                            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(p2, position, p2);
                            normal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(p2, p1, normal), normal);
                            recomputeNormal = false;
                        }
                        if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(p1, position, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON10)) {
                            // if we've reached a corner
                            recomputeNormal = true;
                        }
                    }
                    if (vertexFormat.tangent || vertexFormat.bitangent) {
                        bitangent = ellipsoid.geodeticSurfaceNormal(position, bitangent);
                        if (vertexFormat.tangent) {
                            tangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(bitangent, normal, tangent), tangent);
                        }
                    }
                } else {
                    normal = ellipsoid.geodeticSurfaceNormal(position, normal);
                    if (vertexFormat.tangent || vertexFormat.bitangent) {
                        if (perPositionHeight) {
                            scratchPerPosNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromArray(normals, attrIndex, scratchPerPosNormal);
                            scratchPerPosTangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Z, scratchPerPosNormal, scratchPerPosTangent);
                            scratchPerPosTangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByVector(tangentRotationMatrix, scratchPerPosTangent, scratchPerPosTangent), scratchPerPosTangent);
                            if (vertexFormat.bitangent) {
                                scratchPerPosBitangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(scratchPerPosNormal, scratchPerPosTangent, scratchPerPosBitangent), scratchPerPosBitangent);
                            }
                        }
                        tangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Z, normal, tangent);
                        tangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByVector(tangentRotationMatrix, tangent, tangent), tangent);
                        if (vertexFormat.bitangent) {
                            bitangent = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(normal, tangent, bitangent), bitangent);
                        }
                    }
                }
                if (vertexFormat.normal) {
                    if (options.wall) {
                        normals[attrIndex + bottomOffset] = normal.x;
                        normals[attrIndex1 + bottomOffset] = normal.y;
                        normals[attrIndex2 + bottomOffset] = normal.z;
                    } else if (bottom) {
                        normals[attrIndex + bottomOffset] = -normal.x;
                        normals[attrIndex1 + bottomOffset] = -normal.y;
                        normals[attrIndex2 + bottomOffset] = -normal.z;
                    }
                    if (top && !perPositionHeight || wall) {
                        normals[attrIndex] = normal.x;
                        normals[attrIndex1] = normal.y;
                        normals[attrIndex2] = normal.z;
                    }
                }
                if (shadowVolume) {
                    if (wall) {
                        normal = ellipsoid.geodeticSurfaceNormal(position, normal);
                    }
                    extrudeNormals[attrIndex + bottomOffset] = -normal.x;
                    extrudeNormals[attrIndex1 + bottomOffset] = -normal.y;
                    extrudeNormals[attrIndex2 + bottomOffset] = -normal.z;
                }
                if (vertexFormat.tangent) {
                    if (options.wall) {
                        tangents[attrIndex + bottomOffset] = tangent.x;
                        tangents[attrIndex1 + bottomOffset] = tangent.y;
                        tangents[attrIndex2 + bottomOffset] = tangent.z;
                    } else if (bottom) {
                        tangents[attrIndex + bottomOffset] = -tangent.x;
                        tangents[attrIndex1 + bottomOffset] = -tangent.y;
                        tangents[attrIndex2 + bottomOffset] = -tangent.z;
                    }
                    if (top) {
                        if (perPositionHeight) {
                            tangents[attrIndex] = scratchPerPosTangent.x;
                            tangents[attrIndex1] = scratchPerPosTangent.y;
                            tangents[attrIndex2] = scratchPerPosTangent.z;
                        } else {
                            tangents[attrIndex] = tangent.x;
                            tangents[attrIndex1] = tangent.y;
                            tangents[attrIndex2] = tangent.z;
                        }
                    }
                }
                if (vertexFormat.bitangent) {
                    if (bottom) {
                        bitangents[attrIndex + bottomOffset] = bitangent.x;
                        bitangents[attrIndex1 + bottomOffset] = bitangent.y;
                        bitangents[attrIndex2 + bottomOffset] = bitangent.z;
                    }
                    if (top) {
                        if (perPositionHeight) {
                            bitangents[attrIndex] = scratchPerPosBitangent.x;
                            bitangents[attrIndex1] = scratchPerPosBitangent.y;
                            bitangents[attrIndex2] = scratchPerPosBitangent.z;
                        } else {
                            bitangents[attrIndex] = bitangent.x;
                            bitangents[attrIndex1] = bitangent.y;
                            bitangents[attrIndex2] = bitangent.z;
                        }
                    }
                }
                attrIndex += 3;
            }
        }
        if (vertexFormat.st && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(flatTexcoords)) {
            geometry.attributes.st = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
                componentsPerAttribute: 2,
                values: textureCoordinates
            });
        }
        if (vertexFormat.normal) {
            geometry.attributes.normal = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
                componentsPerAttribute: 3,
                values: normals
            });
        }
        if (vertexFormat.tangent) {
            geometry.attributes.tangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
                componentsPerAttribute: 3,
                values: tangents
            });
        }
        if (vertexFormat.bitangent) {
            geometry.attributes.bitangent = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
                componentsPerAttribute: 3,
                values: bitangents
            });
        }
        if (shadowVolume) {
            geometry.attributes.extrudeDirection = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
                componentsPerAttribute: 3,
                values: extrudeNormals
            });
        }
    }
    if (options.extrude && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.offsetAttribute)) {
        const size = flatPositions.length / 3;
        let offsetAttribute = new Uint8Array(size);
        if (options.offsetAttribute === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryOffsetAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TOP) {
            if (top && bottom || wall) {
                offsetAttribute = offsetAttribute.fill(1, 0, size / 2);
            } else if (top) {
                offsetAttribute = offsetAttribute.fill(1);
            }
        } else {
            const offsetValue = options.offsetAttribute === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryOffsetAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].NONE ? 0 : 1;
            offsetAttribute = offsetAttribute.fill(offsetValue);
        }
        geometry.attributes.applyOffset = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNSIGNED_BYTE,
            componentsPerAttribute: 1,
            values: offsetAttribute
        });
    }
    return geometry;
}
const createGeometryFromPositionsExtrudedPositions = [];
function createGeometryFromPositionsExtruded(ellipsoid, polygon, textureCoordinates, granularity, hierarchy, perPositionHeight, closeTop, closeBottom, vertexFormat, arcType) {
    const geos = {
        walls: []
    };
    let i;
    if (closeTop || closeBottom) {
        const topGeo = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createGeometryFromPositions(ellipsoid, polygon, textureCoordinates, granularity, perPositionHeight, vertexFormat, arcType);
        const edgePoints = topGeo.attributes.position.values;
        const indices = topGeo.indices;
        let numPositions;
        let newIndices;
        if (closeTop && closeBottom) {
            const topBottomPositions = edgePoints.concat(edgePoints);
            numPositions = topBottomPositions.length / 3;
            newIndices = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IndexDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createTypedArray(numPositions, indices.length * 2);
            newIndices.set(indices);
            const ilength = indices.length;
            const length = numPositions / 2;
            for(i = 0; i < ilength; i += 3){
                const i0 = newIndices[i] + length;
                const i1 = newIndices[i + 1] + length;
                const i2 = newIndices[i + 2] + length;
                newIndices[i + ilength] = i2;
                newIndices[i + 1 + ilength] = i1;
                newIndices[i + 2 + ilength] = i0;
            }
            topGeo.attributes.position.values = topBottomPositions;
            if (perPositionHeight && vertexFormat.normal) {
                const normals = topGeo.attributes.normal.values;
                topGeo.attributes.normal.values = new Float32Array(topBottomPositions.length);
                topGeo.attributes.normal.values.set(normals);
            }
            if (vertexFormat.st && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(textureCoordinates)) {
                const texcoords = topGeo.attributes.st.values;
                topGeo.attributes.st.values = new Float32Array(numPositions * 2);
                topGeo.attributes.st.values = texcoords.concat(texcoords);
            }
            topGeo.indices = newIndices;
        } else if (closeBottom) {
            numPositions = edgePoints.length / 3;
            newIndices = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IndexDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createTypedArray(numPositions, indices.length);
            for(i = 0; i < indices.length; i += 3){
                newIndices[i] = indices[i + 2];
                newIndices[i + 1] = indices[i + 1];
                newIndices[i + 2] = indices[i];
            }
            topGeo.indices = newIndices;
        }
        geos.topAndBottom = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryInstance$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            geometry: topGeo
        });
    }
    let outerRing = hierarchy.outerRing;
    const tangentPlane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPoints(outerRing, ellipsoid);
    let positions2D = tangentPlane.projectPointsOntoPlane(outerRing, createGeometryFromPositionsExtrudedPositions);
    let windingOrder = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeWindingOrder2D(positions2D);
    if (windingOrder === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$WindingOrder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].CLOCKWISE) {
        outerRing = outerRing.slice().reverse();
    }
    let wallGeo = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeWallGeometry(outerRing, textureCoordinates, ellipsoid, granularity, perPositionHeight, arcType);
    geos.walls.push(new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryInstance$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
        geometry: wallGeo
    }));
    const holes = hierarchy.holes;
    for(i = 0; i < holes.length; i++){
        let hole = holes[i];
        positions2D = tangentPlane.projectPointsOntoPlane(hole, createGeometryFromPositionsExtrudedPositions);
        windingOrder = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeWindingOrder2D(positions2D);
        if (windingOrder === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$WindingOrder$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COUNTER_CLOCKWISE) {
            hole = hole.slice().reverse();
        }
        wallGeo = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeWallGeometry(hole, textureCoordinates, ellipsoid, granularity, perPositionHeight, arcType);
        geos.walls.push(new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryInstance$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            geometry: wallGeo
        }));
    }
    return geos;
}
/**
 * A description of a polygon on the ellipsoid. The polygon is defined by a polygon hierarchy. Polygon geometry can be rendered with both {@link Primitive} and {@link GroundPrimitive}.
 *
 * @alias PolygonGeometry
 * @constructor
 *
 * @param {object} options Object with the following properties:
 * @param {PolygonHierarchy} options.polygonHierarchy A polygon hierarchy that can include holes.
 * @param {number} [options.height=0.0] The distance in meters between the polygon and the ellipsoid surface.
 * @param {number} [options.extrudedHeight] The distance in meters between the polygon's extruded face and the ellipsoid surface.
 * @param {VertexFormat} [options.vertexFormat=VertexFormat.DEFAULT] The vertex attributes to be computed.
 * @param {number} [options.stRotation=0.0] The rotation of the texture coordinates, in radians. A positive rotation is counter-clockwise.
 * @param {Ellipsoid} [options.ellipsoid=Ellipsoid.default] The ellipsoid to be used as a reference.
 * @param {number} [options.granularity=CesiumMath.RADIANS_PER_DEGREE] The distance, in radians, between each latitude and longitude. Determines the number of positions in the buffer.
 * @param {boolean} [options.perPositionHeight=false] Use the height of options.positions for each position instead of using options.height to determine the height.
 * @param {boolean} [options.closeTop=true] When false, leaves off the top of an extruded polygon open.
 * @param {boolean} [options.closeBottom=true] When false, leaves off the bottom of an extruded polygon open.
 * @param {ArcType} [options.arcType=ArcType.GEODESIC] The type of line the polygon edges must follow. Valid options are {@link ArcType.GEODESIC} and {@link ArcType.RHUMB}.
 * @param {PolygonHierarchy} [options.textureCoordinates] Texture coordinates as a {@link PolygonHierarchy} of {@link Cartesian2} points. Has no effect for ground primitives.
 *
 * @see PolygonGeometry#createGeometry
 * @see PolygonGeometry#fromPositions
 *
 * @demo {@link https://sandcastle.cesium.com/index.html?id=polygon|Cesium Sandcastle Polygon Demo}
 *
 * @example
 * // 1. create a polygon from points
 * const polygon = new Cesium.PolygonGeometry({
 *   polygonHierarchy : new Cesium.PolygonHierarchy(
 *     Cesium.Cartesian3.fromDegreesArray([
 *       -72.0, 40.0,
 *       -70.0, 35.0,
 *       -75.0, 30.0,
 *       -70.0, 30.0,
 *       -68.0, 40.0
 *     ])
 *   )
 * });
 * const geometry = Cesium.PolygonGeometry.createGeometry(polygon);
 *
 * // 2. create a nested polygon with holes
 * const polygonWithHole = new Cesium.PolygonGeometry({
 *   polygonHierarchy : new Cesium.PolygonHierarchy(
 *     Cesium.Cartesian3.fromDegreesArray([
 *       -109.0, 30.0,
 *       -95.0, 30.0,
 *       -95.0, 40.0,
 *       -109.0, 40.0
 *     ]),
 *     [new Cesium.PolygonHierarchy(
 *       Cesium.Cartesian3.fromDegreesArray([
 *         -107.0, 31.0,
 *         -107.0, 39.0,
 *         -97.0, 39.0,
 *         -97.0, 31.0
 *       ]),
 *       [new Cesium.PolygonHierarchy(
 *         Cesium.Cartesian3.fromDegreesArray([
 *           -105.0, 33.0,
 *           -99.0, 33.0,
 *           -99.0, 37.0,
 *           -105.0, 37.0
 *         ]),
 *         [new Cesium.PolygonHierarchy(
 *           Cesium.Cartesian3.fromDegreesArray([
 *             -103.0, 34.0,
 *             -101.0, 34.0,
 *             -101.0, 36.0,
 *             -103.0, 36.0
 *           ])
 *         )]
 *       )]
 *     )]
 *   )
 * });
 * const geometry = Cesium.PolygonGeometry.createGeometry(polygonWithHole);
 *
 * // 3. create extruded polygon
 * const extrudedPolygon = new Cesium.PolygonGeometry({
 *   polygonHierarchy : new Cesium.PolygonHierarchy(
 *     Cesium.Cartesian3.fromDegreesArray([
 *       -72.0, 40.0,
 *       -70.0, 35.0,
 *       -75.0, 30.0,
 *       -70.0, 30.0,
 *       -68.0, 40.0
 *     ])
 *   ),
 *   extrudedHeight: 300000
 * });
 * const geometry = Cesium.PolygonGeometry.createGeometry(extrudedPolygon);
 */ function PolygonGeometry(options) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("options", options);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("options.polygonHierarchy", options.polygonHierarchy);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.perPositionHeight) && options.perPositionHeight && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.height)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Cannot use both options.perPositionHeight and options.height");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.arcType) && options.arcType !== __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC && options.arcType !== __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Invalid arcType. Valid options are ArcType.GEODESIC and ArcType.RHUMB.");
    }
    //>>includeEnd('debug');
    const polygonHierarchy = options.polygonHierarchy;
    const vertexFormat = options.vertexFormat ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].DEFAULT;
    const ellipsoid = options.ellipsoid ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].default;
    const granularity = options.granularity ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RADIANS_PER_DEGREE;
    const stRotation = options.stRotation ?? 0.0;
    const textureCoordinates = options.textureCoordinates;
    const perPositionHeight = options.perPositionHeight ?? false;
    const perPositionHeightExtrude = perPositionHeight && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.extrudedHeight);
    let height = options.height ?? 0.0;
    let extrudedHeight = options.extrudedHeight ?? height;
    if (!perPositionHeightExtrude) {
        const h = Math.max(height, extrudedHeight);
        extrudedHeight = Math.min(height, extrudedHeight);
        height = h;
    }
    this._vertexFormat = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(vertexFormat);
    this._ellipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(ellipsoid);
    this._granularity = granularity;
    this._stRotation = stRotation;
    this._height = height;
    this._extrudedHeight = extrudedHeight;
    this._closeTop = options.closeTop ?? true;
    this._closeBottom = options.closeBottom ?? true;
    this._polygonHierarchy = polygonHierarchy;
    this._perPositionHeight = perPositionHeight;
    this._perPositionHeightExtrude = perPositionHeightExtrude;
    this._shadowVolume = options.shadowVolume ?? false;
    this._workerName = "createPolygonGeometry";
    this._offsetAttribute = options.offsetAttribute;
    this._arcType = options.arcType ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC;
    this._rectangle = undefined;
    this._textureCoordinateRotationPoints = undefined;
    this._textureCoordinates = textureCoordinates;
    /**
   * The number of elements used to pack the object into an array.
   * @type {number}
   */ this.packedLength = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeHierarchyPackedLength(polygonHierarchy, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength + (textureCoordinates ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeHierarchyPackedLength(textureCoordinates, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]) : 1) + 12;
}
/**
 * A description of a polygon from an array of positions. Polygon geometry can be rendered with both {@link Primitive} and {@link GroundPrimitive}.
 *
 * @param {object} options Object with the following properties:
 * @param {Cartesian3[]} options.positions An array of positions that defined the corner points of the polygon.
 * @param {number} [options.height=0.0] The height of the polygon.
 * @param {number} [options.extrudedHeight] The height of the polygon extrusion.
 * @param {VertexFormat} [options.vertexFormat=VertexFormat.DEFAULT] The vertex attributes to be computed.
 * @param {number} [options.stRotation=0.0] The rotation of the texture coordinates, in radians. A positive rotation is counter-clockwise.
 * @param {Ellipsoid} [options.ellipsoid=Ellipsoid.default] The ellipsoid to be used as a reference.
 * @param {number} [options.granularity=CesiumMath.RADIANS_PER_DEGREE] The distance, in radians, between each latitude and longitude. Determines the number of positions in the buffer.
 * @param {boolean} [options.perPositionHeight=false] Use the height of options.positions for each position instead of using options.height to determine the height.
 * @param {boolean} [options.closeTop=true] When false, leaves off the top of an extruded polygon open.
 * @param {boolean} [options.closeBottom=true] When false, leaves off the bottom of an extruded polygon open.
 * @param {ArcType} [options.arcType=ArcType.GEODESIC] The type of line the polygon edges must follow. Valid options are {@link ArcType.GEODESIC} and {@link ArcType.RHUMB}.
 * @param {PolygonHierarchy} [options.textureCoordinates] Texture coordinates as a {@link PolygonHierarchy} of {@link Cartesian2} points. Has no effect for ground primitives.
 * @returns {PolygonGeometry}
 *
 * @example
 * // create a polygon from points
 * const polygon = Cesium.PolygonGeometry.fromPositions({
 *   positions : Cesium.Cartesian3.fromDegreesArray([
 *     -72.0, 40.0,
 *     -70.0, 35.0,
 *     -75.0, 30.0,
 *     -70.0, 30.0,
 *     -68.0, 40.0
 *   ])
 * });
 * const geometry = Cesium.PolygonGeometry.createGeometry(polygon);
 *
 * @see PolygonGeometry#createGeometry
 */ PolygonGeometry.fromPositions = function(options) {
    options = options ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Frozen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EMPTY_OBJECT;
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("options.positions", options.positions);
    //>>includeEnd('debug');
    const newOptions = {
        polygonHierarchy: {
            positions: options.positions
        },
        height: options.height,
        extrudedHeight: options.extrudedHeight,
        vertexFormat: options.vertexFormat,
        stRotation: options.stRotation,
        ellipsoid: options.ellipsoid,
        granularity: options.granularity,
        perPositionHeight: options.perPositionHeight,
        closeTop: options.closeTop,
        closeBottom: options.closeBottom,
        offsetAttribute: options.offsetAttribute,
        arcType: options.arcType,
        textureCoordinates: options.textureCoordinates
    };
    return new PolygonGeometry(newOptions);
};
/**
 * Stores the provided instance into the provided array.
 *
 * @param {PolygonGeometry} value The value to pack.
 * @param {number[]} array The array to pack into.
 * @param {number} [startingIndex=0] The index into the array at which to start packing the elements.
 *
 * @returns {number[]} The array that was packed into
 */ PolygonGeometry.pack = function(value, array, startingIndex) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("value", value);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    startingIndex = startingIndex ?? 0;
    startingIndex = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packPolygonHierarchy(value._polygonHierarchy, array, startingIndex, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(value._ellipsoid, array, startingIndex);
    startingIndex += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(value._vertexFormat, array, startingIndex);
    startingIndex += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    array[startingIndex++] = value._height;
    array[startingIndex++] = value._extrudedHeight;
    array[startingIndex++] = value._granularity;
    array[startingIndex++] = value._stRotation;
    array[startingIndex++] = value._perPositionHeightExtrude ? 1.0 : 0.0;
    array[startingIndex++] = value._perPositionHeight ? 1.0 : 0.0;
    array[startingIndex++] = value._closeTop ? 1.0 : 0.0;
    array[startingIndex++] = value._closeBottom ? 1.0 : 0.0;
    array[startingIndex++] = value._shadowVolume ? 1.0 : 0.0;
    array[startingIndex++] = value._offsetAttribute ?? -1;
    array[startingIndex++] = value._arcType;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(value._textureCoordinates)) {
        startingIndex = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packPolygonHierarchy(value._textureCoordinates, array, startingIndex, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
    } else {
        array[startingIndex++] = -1.0;
    }
    array[startingIndex++] = value.packedLength;
    return array;
};
const scratchEllipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_SPHERE);
const scratchVertexFormat = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
//Only used to avoid inability to default construct.
const dummyOptions = {
    polygonHierarchy: {}
};
/**
 * Retrieves an instance from a packed array.
 *
 * @param {number[]} array The packed array.
 * @param {number} [startingIndex=0] The starting index of the element to be unpacked.
 * @param {PolygonGeometry} [result] The object into which to store the result.
 * @returns {PolygonGeometry} The modified result parameter or a new PolygonGeometry instance if one was not provided.
 */ PolygonGeometry.unpack = function(array, startingIndex, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    startingIndex = startingIndex ?? 0;
    const polygonHierarchy = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpackPolygonHierarchy(array, startingIndex, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
    startingIndex = polygonHierarchy.startingIndex;
    delete polygonHierarchy.startingIndex;
    const ellipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, startingIndex, scratchEllipsoid);
    startingIndex += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    const vertexFormat = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, startingIndex, scratchVertexFormat);
    startingIndex += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    const height = array[startingIndex++];
    const extrudedHeight = array[startingIndex++];
    const granularity = array[startingIndex++];
    const stRotation = array[startingIndex++];
    const perPositionHeightExtrude = array[startingIndex++] === 1.0;
    const perPositionHeight = array[startingIndex++] === 1.0;
    const closeTop = array[startingIndex++] === 1.0;
    const closeBottom = array[startingIndex++] === 1.0;
    const shadowVolume = array[startingIndex++] === 1.0;
    const offsetAttribute = array[startingIndex++];
    const arcType = array[startingIndex++];
    const textureCoordinates = array[startingIndex] === -1.0 ? undefined : __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpackPolygonHierarchy(array, startingIndex, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]);
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(textureCoordinates)) {
        startingIndex = textureCoordinates.startingIndex;
        delete textureCoordinates.startingIndex;
    } else {
        startingIndex++;
    }
    const packedLength = array[startingIndex++];
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new PolygonGeometry(dummyOptions);
    }
    result._polygonHierarchy = polygonHierarchy;
    result._ellipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(ellipsoid, result._ellipsoid);
    result._vertexFormat = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(vertexFormat, result._vertexFormat);
    result._height = height;
    result._extrudedHeight = extrudedHeight;
    result._granularity = granularity;
    result._stRotation = stRotation;
    result._perPositionHeightExtrude = perPositionHeightExtrude;
    result._perPositionHeight = perPositionHeight;
    result._closeTop = closeTop;
    result._closeBottom = closeBottom;
    result._shadowVolume = shadowVolume;
    result._offsetAttribute = offsetAttribute === -1 ? undefined : offsetAttribute;
    result._arcType = arcType;
    result._textureCoordinates = textureCoordinates;
    result.packedLength = packedLength;
    return result;
};
const scratchCartesian0 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian1 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPolarClosest = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function expandRectangle(polar, lastPolar, ellipsoid, arcType, polygon, result) {
    const longitude = polar.longitude;
    const lonAdjusted = longitude >= 0.0 ? longitude : longitude + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI;
    polygon.westOverIdl = Math.min(polygon.westOverIdl, lonAdjusted);
    polygon.eastOverIdl = Math.max(polygon.eastOverIdl, lonAdjusted);
    result.west = Math.min(result.west, longitude);
    result.east = Math.max(result.east, longitude);
    const latitude = polar.getLatitude(ellipsoid);
    let segmentLatitude = latitude;
    result.south = Math.min(result.south, latitude);
    result.north = Math.max(result.north, latitude);
    if (arcType !== __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
        // Geodesics will need to find the closest point on line. Rhumb lines will not have a latitude greater in magnitude than either of their endpoints.
        const segment = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(lastPolar.position, polar.position, scratchCartesian0);
        const t = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(lastPolar.position, segment) / __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(segment, segment);
        if (t > 0.0 && t < 1.0) {
            const projected = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(lastPolar.position, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(segment, -t, segment), scratchCartesian1);
            const closestPolar = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(lastPolar, scratchPolarClosest);
            closestPolar.position = projected;
            const adjustedLatitude = closestPolar.getLatitude(ellipsoid);
            result.south = Math.min(result.south, adjustedLatitude);
            result.north = Math.max(result.north, adjustedLatitude);
            if (Math.abs(latitude) > Math.abs(adjustedLatitude)) {
                segmentLatitude = adjustedLatitude;
            }
        }
    }
    const direction = lastPolar.x * polar.y - polar.x * lastPolar.y;
    // The total internal angle in either hemisphere determines if the pole is inside or outside the polygon
    let angle = Math.sign(direction);
    if (angle !== 0.0) {
        angle *= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].angleBetween(lastPolar.position, polar.position);
    }
    if (segmentLatitude >= 0.0) {
        polygon.northAngle += angle;
    }
    if (segmentLatitude <= 0.0) {
        polygon.southAngle += angle;
    }
}
const scratchPolar = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPolarPrevious = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const polygon = {
    northAngle: 0.0,
    southAngle: 0.0,
    westOverIdl: 0.0,
    eastOverIdl: 0.0
};
/**
 * Computes a rectangle which encloses the polygon defined by the list of positions, including cases over the international date line and the poles.
 *
 * @param {Cartesian3[]} positions A linear ring defining the outer boundary of the polygon.
 * @param {Ellipsoid} [ellipsoid=Ellipsoid.default] The ellipsoid to be used as a reference.
 * @param {ArcType} [arcType=ArcType.GEODESIC] The type of line the polygon edges must follow. Valid options are {@link ArcType.GEODESIC} and {@link ArcType.RHUMB}.
 * @param {Rectangle} [result] An object in which to store the result.
 *
 * @returns {Rectangle} The result rectangle
 */ PolygonGeometry.computeRectangleFromPositions = function(positions, ellipsoid, arcType, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("positions", positions);
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
    }
    if (positions.length < 3) {
        return result;
    }
    result.west = Number.POSITIVE_INFINITY;
    result.east = Number.NEGATIVE_INFINITY;
    result.south = Number.POSITIVE_INFINITY;
    result.north = Number.NEGATIVE_INFINITY;
    polygon.northAngle = 0.0;
    polygon.southAngle = 0.0;
    polygon.westOverIdl = Number.POSITIVE_INFINITY;
    polygon.eastOverIdl = Number.NEGATIVE_INFINITY;
    const positionsLength = positions.length;
    let lastPolarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(positions[0], scratchPolarPrevious);
    for(let i = 1; i < positionsLength; i++){
        const polarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(positions[i], scratchPolar);
        expandRectangle(polarPosition, lastPolarPosition, ellipsoid, arcType, polygon, result);
        lastPolarPosition = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(polarPosition, lastPolarPosition);
    }
    expandRectangle(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(positions[0], scratchPolar), lastPolarPosition, ellipsoid, arcType, polygon, result);
    if (result.east - result.west > polygon.eastOverIdl - polygon.westOverIdl) {
        result.west = polygon.westOverIdl;
        result.east = polygon.eastOverIdl;
        if (result.east > __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
            result.east = result.east - __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI;
        }
        if (result.west > __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
            result.west = result.west - __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI;
        }
    }
    // If either pole is inside the polygon, adjust the rectangle so the pole is included
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(Math.abs(polygon.northAngle), __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON10)) {
        result.north = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO;
        result.east = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI;
        result.west = -__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI;
    }
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(Math.abs(polygon.southAngle), __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON10)) {
        result.south = -__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO;
        result.east = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI;
        result.west = -__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI;
    }
    return result;
};
const scratchPolarForPlane = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function getTangentPlane(rectangle, positions, ellipsoid) {
    if (rectangle.height >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI || rectangle.width >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
        const polar = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(positions[0], scratchPolarForPlane);
        return polar.tangentPlane;
    }
    // Use a local tangent plane for smaller extents
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPoints(positions, ellipsoid);
}
const scratchCartographicCyllindrical = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function createProjectTo2d(rectangle, outerPositions, ellipsoid) {
    return (positions, results)=>{
        // If the polygon positions span a large enough extent, use a specialized projection
        if (rectangle.height >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI || rectangle.width >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
            // polygons that cross the equator must use cyllindrical coordinates to correctly compute winding order.
            if (rectangle.south < 0 && rectangle.north > 0) {
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(results)) {
                    results = [];
                }
                for(let i = 0; i < positions.length; ++i){
                    const cartographic = ellipsoid.cartesianToCartographic(positions[i], scratchCartographicCyllindrical);
                    results[i] = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](cartographic.longitude / __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI, cartographic.latitude / __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO);
                }
                results.length = positions.length;
                return results;
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesianArray(positions, results);
        }
        // Use a local tangent plane for smaller extents
        const tangentPlane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPoints(outerPositions, ellipsoid);
        return tangentPlane.projectPointsOntoPlane(positions, results);
    };
}
function createProjectPositionTo2d(rectangle, outerRing, ellipsoid) {
    // If the polygon positions span a large enough extent, use a specialized projection
    if (rectangle.height >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI || rectangle.width >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
        return (position, result)=>{
            // polygons that cross the equator must use cyllindrical coordinates to correctly compute winding order.
            if (rectangle.south < 0 && rectangle.north > 0) {
                const cartographic = ellipsoid.cartesianToCartographic(position, scratchCartographicCyllindrical);
                if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
                    result = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
                }
                result.x = cartographic.longitude / __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI;
                result.y = cartographic.latitude / __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO;
                return result;
            }
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Stereographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(position, result);
        };
    }
    const tangentPlane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPoints(outerRing, ellipsoid);
    return (position, result)=>{
        // Use a local tangent plane for smaller extents
        return tangentPlane.projectPointsOntoPlane(position, result);
    };
}
function createSplitPolygons(rectangle, ellipsoid, arcType, perPositionHeight) {
    return (polygons, results)=>{
        if (!perPositionHeight && (rectangle.height >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO || rectangle.width >= 2 * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_THREE)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].splitPolygonsOnEquator(polygons, ellipsoid, arcType, results);
        }
        return polygons;
    };
}
function computeBoundingRectangle(outerRing, rectangle, ellipsoid, stRotation) {
    if (rectangle.height >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI || rectangle.width >= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingRectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRectangle(rectangle, undefined, scratchBoundingRectangle);
    }
    const outerPositions = outerRing;
    const tangentPlane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPoints(outerPositions, ellipsoid);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeBoundingRectangle(tangentPlane.plane.normal, tangentPlane.projectPointOntoPlane.bind(tangentPlane), outerPositions, stRotation, scratchBoundingRectangle);
}
/**
 * Computes the geometric representation of a polygon, including its vertices, indices, and a bounding sphere.
 *
 * @param {PolygonGeometry} polygonGeometry A description of the polygon.
 * @returns {Geometry|undefined} The computed vertices and indices.
 */ PolygonGeometry.createGeometry = function(polygonGeometry) {
    const vertexFormat = polygonGeometry._vertexFormat;
    const ellipsoid = polygonGeometry._ellipsoid;
    const granularity = polygonGeometry._granularity;
    const stRotation = polygonGeometry._stRotation;
    const polygonHierarchy = polygonGeometry._polygonHierarchy;
    const perPositionHeight = polygonGeometry._perPositionHeight;
    const closeTop = polygonGeometry._closeTop;
    const closeBottom = polygonGeometry._closeBottom;
    const arcType = polygonGeometry._arcType;
    const textureCoordinates = polygonGeometry._textureCoordinates;
    const hasTextureCoordinates = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(textureCoordinates);
    const outerPositions = polygonHierarchy.positions;
    if (outerPositions.length < 3) {
        return;
    }
    const rectangle = polygonGeometry.rectangle;
    const results = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].polygonsFromHierarchy(polygonHierarchy, hasTextureCoordinates, createProjectTo2d(rectangle, outerPositions, ellipsoid), !perPositionHeight, ellipsoid, createSplitPolygons(rectangle, ellipsoid, arcType, perPositionHeight));
    const hierarchy = results.hierarchy;
    const polygons = results.polygons;
    const dummyFunction = function(identity) {
        return identity;
    };
    const textureCoordinatePolygons = hasTextureCoordinates ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].polygonsFromHierarchy(textureCoordinates, true, dummyFunction, false, ellipsoid).polygons : undefined;
    if (hierarchy.length === 0) {
        return;
    }
    const outerRing = hierarchy[0].outerRing;
    const boundingRectangle = computeBoundingRectangle(outerRing, rectangle, ellipsoid, stRotation);
    const geometries = [];
    const height = polygonGeometry._height;
    const extrudedHeight = polygonGeometry._extrudedHeight;
    const extrude = polygonGeometry._perPositionHeightExtrude || !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(height, extrudedHeight, 0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON2);
    const options = {
        perPositionHeight: perPositionHeight,
        vertexFormat: vertexFormat,
        geometry: undefined,
        rotationAxis: getTangentPlane(rectangle, outerRing, ellipsoid).plane.normal,
        projectTo2d: createProjectPositionTo2d(rectangle, outerRing, ellipsoid),
        boundingRectangle: boundingRectangle,
        ellipsoid: ellipsoid,
        stRotation: stRotation,
        textureCoordinates: undefined,
        bottom: false,
        top: true,
        wall: false,
        extrude: false,
        arcType: arcType
    };
    let i;
    if (extrude) {
        options.extrude = true;
        options.top = closeTop;
        options.bottom = closeBottom;
        options.shadowVolume = polygonGeometry._shadowVolume;
        options.offsetAttribute = polygonGeometry._offsetAttribute;
        for(i = 0; i < polygons.length; i++){
            const splitGeometry = createGeometryFromPositionsExtruded(ellipsoid, polygons[i], hasTextureCoordinates ? textureCoordinatePolygons[i] : undefined, granularity, hierarchy[i], perPositionHeight, closeTop, closeBottom, vertexFormat, arcType);
            let topAndBottom;
            if (closeTop && closeBottom) {
                topAndBottom = splitGeometry.topAndBottom;
                options.geometry = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].scaleToGeodeticHeightExtruded(topAndBottom.geometry, height, extrudedHeight, ellipsoid, perPositionHeight);
            } else if (closeTop) {
                topAndBottom = splitGeometry.topAndBottom;
                topAndBottom.geometry.attributes.position.values = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].scaleToGeodeticHeight(topAndBottom.geometry.attributes.position.values, height, ellipsoid, !perPositionHeight);
                options.geometry = topAndBottom.geometry;
            } else if (closeBottom) {
                topAndBottom = splitGeometry.topAndBottom;
                topAndBottom.geometry.attributes.position.values = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].scaleToGeodeticHeight(topAndBottom.geometry.attributes.position.values, extrudedHeight, ellipsoid, true);
                options.geometry = topAndBottom.geometry;
            }
            if (closeTop || closeBottom) {
                options.wall = false;
                topAndBottom.geometry = computeAttributes(options);
                geometries.push(topAndBottom);
            }
            const walls = splitGeometry.walls;
            options.wall = true;
            for(let k = 0; k < walls.length; k++){
                const wall = walls[k];
                options.geometry = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].scaleToGeodeticHeightExtruded(wall.geometry, height, extrudedHeight, ellipsoid, perPositionHeight);
                wall.geometry = computeAttributes(options);
                geometries.push(wall);
            }
        }
    } else {
        for(i = 0; i < polygons.length; i++){
            const geometryInstance = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryInstance$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                geometry: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonGeometryLibrary$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createGeometryFromPositions(ellipsoid, polygons[i], hasTextureCoordinates ? textureCoordinatePolygons[i] : undefined, granularity, perPositionHeight, vertexFormat, arcType)
            });
            geometryInstance.geometry.attributes.position.values = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$PolygonPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].scaleToGeodeticHeight(geometryInstance.geometry.attributes.position.values, height, ellipsoid, !perPositionHeight);
            options.geometry = geometryInstance.geometry;
            geometryInstance.geometry = computeAttributes(options);
            if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(polygonGeometry._offsetAttribute)) {
                const length = geometryInstance.geometry.attributes.position.values.length;
                const offsetValue = polygonGeometry._offsetAttribute === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryOffsetAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].NONE ? 0 : 1;
                const applyOffset = new Uint8Array(length / 3).fill(offsetValue);
                geometryInstance.geometry.attributes.applyOffset = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
                    componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNSIGNED_BYTE,
                    componentsPerAttribute: 1,
                    values: applyOffset
                });
            }
            geometries.push(geometryInstance);
        }
    }
    const geometry = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryPipeline$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].combineInstances(geometries)[0];
    geometry.attributes.position.values = new Float64Array(geometry.attributes.position.values);
    geometry.indices = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IndexDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].createTypedArray(geometry.attributes.position.values.length / 3, geometry.indices);
    const attributes = geometry.attributes;
    const boundingSphere = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromVertices(attributes.position.values);
    if (!vertexFormat.position) {
        delete attributes.position;
    }
    return new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Geometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
        attributes: attributes,
        indices: geometry.indices,
        primitiveType: geometry.primitiveType,
        boundingSphere: boundingSphere,
        offsetAttribute: polygonGeometry._offsetAttribute
    });
};
/**
 * @private
 */ PolygonGeometry.createShadowVolume = function(polygonGeometry, minHeightFunc, maxHeightFunc) {
    const granularity = polygonGeometry._granularity;
    const ellipsoid = polygonGeometry._ellipsoid;
    const minHeight = minHeightFunc(granularity, ellipsoid);
    const maxHeight = maxHeightFunc(granularity, ellipsoid);
    return new PolygonGeometry({
        polygonHierarchy: polygonGeometry._polygonHierarchy,
        ellipsoid: ellipsoid,
        stRotation: polygonGeometry._stRotation,
        granularity: granularity,
        perPositionHeight: false,
        extrudedHeight: minHeight,
        height: maxHeight,
        vertexFormat: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$VertexFormat$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].POSITION_ONLY,
        shadowVolume: true,
        arcType: polygonGeometry._arcType
    });
};
function textureCoordinateRotationPoints(polygonGeometry) {
    const stRotation = -polygonGeometry._stRotation;
    if (stRotation === 0.0) {
        return [
            0,
            0,
            0,
            1,
            1,
            0
        ];
    }
    const ellipsoid = polygonGeometry._ellipsoid;
    const positions = polygonGeometry._polygonHierarchy.positions;
    const boundingRectangle = polygonGeometry.rectangle;
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Geometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]._textureCoordinateRotationPoints(positions, stRotation, ellipsoid, boundingRectangle);
}
Object.defineProperties(PolygonGeometry.prototype, {
    /**
   * @private
   */ rectangle: {
        get: function() {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(this._rectangle)) {
                const positions = this._polygonHierarchy.positions;
                this._rectangle = PolygonGeometry.computeRectangleFromPositions(positions, this._ellipsoid, this._arcType);
            }
            return this._rectangle;
        }
    },
    /**
   * For remapping texture coordinates when rendering PolygonGeometries as GroundPrimitives.
   * @private
   */ textureCoordinateRotationPoints: {
        get: function() {
            if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(this._textureCoordinateRotationPoints)) {
                this._textureCoordinateRotationPoints = textureCoordinateRotationPoints(this);
            }
            return this._textureCoordinateRotationPoints;
        }
    }
});
const __TURBOPACK__default__export__ = PolygonGeometry;
}),
]);

//# sourceMappingURL=0f661_%40cesium_engine_Source_Core_PolygonGeometry_836a1589.js.map