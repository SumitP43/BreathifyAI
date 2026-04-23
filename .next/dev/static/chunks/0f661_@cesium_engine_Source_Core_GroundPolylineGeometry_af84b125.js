(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GroundPolylineGeometry.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ApproximateTerrainHeights$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ApproximateTerrainHeights.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ArcType.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$arrayRemoveDuplicates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/arrayRemoveDuplicates.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/BoundingSphere.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartographic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Check.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/ComponentDatatype.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Frozen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Frozen.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/defined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/DeveloperError.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Ellipsoid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidGeodesic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EllipsoidGeodesic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidRhumbLine$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EllipsoidRhumbLine.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EncodedCartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EncodedCartesian3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeographicProjection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeographicProjection.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Geometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Geometry.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/GeometryAttribute.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IntersectionTests$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/IntersectionTests.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Math.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Matrix3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Plane.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Quaternion.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Rectangle.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$WebMercatorProjection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/WebMercatorProjection.js [app-client] (ecmascript)");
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
const PROJECTIONS = [
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeographicProjection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"],
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$WebMercatorProjection$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]
];
const PROJECTION_COUNT = PROJECTIONS.length;
const MITER_BREAK_SMALL = Math.cos(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toRadians(30.0));
const MITER_BREAK_LARGE = Math.cos(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toRadians(150.0));
// Initial heights for constructing the wall.
// Keeping WALL_INITIAL_MIN_HEIGHT near the ellipsoid surface helps
// prevent precision problems with planes in the shader.
// Putting the start point of a plane at ApproximateTerrainHeights._defaultMinTerrainHeight,
// which is a highly conservative bound, usually puts the plane origin several thousands
// of meters away from the actual terrain, causing floating point problems when checking
// fragments on terrain against the plane.
// Ellipsoid height is generally much closer.
// The initial max height is arbitrary.
// Both heights are corrected using ApproximateTerrainHeights for computing the actual volume geometry.
const WALL_INITIAL_MIN_HEIGHT = 0.0;
const WALL_INITIAL_MAX_HEIGHT = 1000.0;
/**
 * A description of a polyline on terrain or 3D Tiles. Only to be used with {@link GroundPolylinePrimitive}.
 *
 * @alias GroundPolylineGeometry
 * @constructor
 *
 * @param {object} options Options with the following properties:
 * @param {Cartesian3[]} options.positions An array of {@link Cartesian3} defining the polyline's points. Heights above the ellipsoid will be ignored.
 * @param {number} [options.width=1.0] The screen space width in pixels.
 * @param {number} [options.granularity=9999.0] The distance interval in meters used for interpolating options.points. Defaults to 9999.0 meters. Zero indicates no interpolation.
 * @param {boolean} [options.loop=false] Whether during geometry creation a line segment will be added between the last and first line positions to make this Polyline a loop.
 * @param {ArcType} [options.arcType=ArcType.GEODESIC] The type of line the polyline segments must follow. Valid options are {@link ArcType.GEODESIC} and {@link ArcType.RHUMB}.
 *
 * @exception {DeveloperError} At least two positions are required.
 *
 * @see GroundPolylinePrimitive
 *
 * @example
 * const positions = Cesium.Cartesian3.fromDegreesArray([
 *   -112.1340164450331, 36.05494287836128,
 *   -112.08821010582645, 36.097804071380715,
 *   -112.13296079730024, 36.168769146801104
 * ]);
 *
 * const geometry = new Cesium.GroundPolylineGeometry({
 *   positions : positions
 * });
 */ function GroundPolylineGeometry(options) {
    options = options ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Frozen$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EMPTY_OBJECT;
    const positions = options.positions;
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(positions) || positions.length < 2) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("At least two positions are required.");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(options.arcType) && options.arcType !== __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC && options.arcType !== __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Valid options for arcType are ArcType.GEODESIC and ArcType.RHUMB.");
    }
    //>>includeEnd('debug');
    /**
   * The screen space width in pixels.
   * @type {number}
   */ this.width = options.width ?? 1.0; // Doesn't get packed, not necessary for computing geometry.
    this._positions = positions;
    /**
   * The distance interval used for interpolating options.points. Zero indicates no interpolation.
   * Default of 9999.0 allows centimeter accuracy with 32 bit floating point.
   * @type {boolean}
   * @default 9999.0
   */ this.granularity = options.granularity ?? 9999.0;
    /**
   * Whether during geometry creation a line segment will be added between the last and first line positions to make this Polyline a loop.
   * If the geometry has two positions this parameter will be ignored.
   * @type {boolean}
   * @default false
   */ this.loop = options.loop ?? false;
    /**
   * The type of path the polyline must follow. Valid options are {@link ArcType.GEODESIC} and {@link ArcType.RHUMB}.
   * @type {ArcType}
   * @default ArcType.GEODESIC
   */ this.arcType = options.arcType ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC;
    this._ellipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].default;
    // MapProjections can't be packed, so store the index to a known MapProjection.
    this._projectionIndex = 0;
    this._workerName = "createGroundPolylineGeometry";
    // Used by GroundPolylinePrimitive to signal worker that scenemode is 3D only.
    this._scene3DOnly = false;
}
Object.defineProperties(GroundPolylineGeometry.prototype, {
    /**
   * The number of elements used to pack the object into an array.
   * @memberof GroundPolylineGeometry.prototype
   * @type {number}
   * @readonly
   * @private
   */ packedLength: {
        get: function() {
            return 1.0 + this._positions.length * 3 + 1.0 + 1.0 + 1.0 + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength + 1.0 + 1.0;
        }
    }
});
/**
 * Set the GroundPolylineGeometry's projection and ellipsoid.
 * Used by GroundPolylinePrimitive to signal scene information to the geometry for generating 2D attributes.
 *
 * @param {GroundPolylineGeometry} groundPolylineGeometry GroundPolylinGeometry describing a polyline on terrain or 3D Tiles.
 * @param {Projection} mapProjection A MapProjection used for projecting cartographic coordinates to 2D.
 * @private
 */ GroundPolylineGeometry.setProjectionAndEllipsoid = function(groundPolylineGeometry, mapProjection) {
    let projectionIndex = 0;
    for(let i = 0; i < PROJECTION_COUNT; i++){
        if (mapProjection instanceof PROJECTIONS[i]) {
            projectionIndex = i;
            break;
        }
    }
    groundPolylineGeometry._projectionIndex = projectionIndex;
    groundPolylineGeometry._ellipsoid = mapProjection.ellipsoid;
};
const cart3Scratch1 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cart3Scratch2 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cart3Scratch3 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function computeRightNormal(start, end, maxHeight, ellipsoid, result) {
    const startBottom = getPosition(ellipsoid, start, 0.0, cart3Scratch1);
    const startTop = getPosition(ellipsoid, start, maxHeight, cart3Scratch2);
    const endBottom = getPosition(ellipsoid, end, 0.0, cart3Scratch3);
    const up = direction(startTop, startBottom, cart3Scratch2);
    const forward = direction(endBottom, startBottom, cart3Scratch3);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(forward, up, result);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
}
const interpolatedCartographicScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const interpolatedBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const interpolatedTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const interpolatedNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function interpolateSegment(start, end, minHeight, maxHeight, granularity, arcType, ellipsoid, normalsArray, bottomPositionsArray, topPositionsArray, cartographicsArray) {
    if (granularity === 0.0) {
        return;
    }
    let ellipsoidLine;
    if (arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC) {
        ellipsoidLine = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidGeodesic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](start, end, ellipsoid);
    } else if (arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
        ellipsoidLine = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidRhumbLine$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](start, end, ellipsoid);
    }
    const surfaceDistance = ellipsoidLine.surfaceDistance;
    if (surfaceDistance < granularity) {
        return;
    }
    // Compute rightwards normal applicable at all interpolated points
    const interpolatedNormal = computeRightNormal(start, end, maxHeight, ellipsoid, interpolatedNormalScratch);
    const segments = Math.ceil(surfaceDistance / granularity);
    const interpointDistance = surfaceDistance / segments;
    let distanceFromStart = interpointDistance;
    const pointsToAdd = segments - 1;
    let packIndex = normalsArray.length;
    for(let i = 0; i < pointsToAdd; i++){
        const interpolatedCartographic = ellipsoidLine.interpolateUsingSurfaceDistance(distanceFromStart, interpolatedCartographicScratch);
        const interpolatedBottom = getPosition(ellipsoid, interpolatedCartographic, minHeight, interpolatedBottomScratch);
        const interpolatedTop = getPosition(ellipsoid, interpolatedCartographic, maxHeight, interpolatedTopScratch);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(interpolatedNormal, normalsArray, packIndex);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(interpolatedBottom, bottomPositionsArray, packIndex);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(interpolatedTop, topPositionsArray, packIndex);
        cartographicsArray.push(interpolatedCartographic.latitude);
        cartographicsArray.push(interpolatedCartographic.longitude);
        packIndex += 3;
        distanceFromStart += interpointDistance;
    }
}
const heightlessCartographicScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function getPosition(ellipsoid, cartographic, height, result) {
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(cartographic, heightlessCartographicScratch);
    heightlessCartographicScratch.height = height;
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toCartesian(heightlessCartographicScratch, ellipsoid, result);
}
/**
 * Stores the provided instance into the provided array.
 *
 * @param {PolygonGeometry} value The value to pack.
 * @param {number[]} array The array to pack into.
 * @param {number} [startingIndex=0] The index into the array at which to start packing the elements.
 *
 * @returns {number[]} The array that was packed into
 */ GroundPolylineGeometry.pack = function(value, array, startingIndex) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("value", value);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    let index = startingIndex ?? 0;
    const positions = value._positions;
    const positionsLength = positions.length;
    array[index++] = positionsLength;
    for(let i = 0; i < positionsLength; ++i){
        const cartesian = positions[i];
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(cartesian, array, index);
        index += 3;
    }
    array[index++] = value.granularity;
    array[index++] = value.loop ? 1.0 : 0.0;
    array[index++] = value.arcType;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(value._ellipsoid, array, index);
    index += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    array[index++] = value._projectionIndex;
    array[index++] = value._scene3DOnly ? 1.0 : 0.0;
    return array;
};
/**
 * Retrieves an instance from a packed array.
 *
 * @param {number[]} array The packed array.
 * @param {number} [startingIndex=0] The starting index of the element to be unpacked.
 * @param {PolygonGeometry} [result] The object into which to store the result.
 */ GroundPolylineGeometry.unpack = function(array, startingIndex, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    let index = startingIndex ?? 0;
    const positionsLength = array[index++];
    const positions = new Array(positionsLength);
    for(let i = 0; i < positionsLength; i++){
        positions[i] = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, index);
        index += 3;
    }
    const granularity = array[index++];
    const loop = array[index++] === 1.0;
    const arcType = array[index++];
    const ellipsoid = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, index);
    index += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
    const projectionIndex = array[index++];
    const scene3DOnly = array[index++] === 1.0;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new GroundPolylineGeometry({
            positions: positions
        });
    }
    result._positions = positions;
    result.granularity = granularity;
    result.loop = loop;
    result.arcType = arcType;
    result._ellipsoid = ellipsoid;
    result._projectionIndex = projectionIndex;
    result._scene3DOnly = scene3DOnly;
    return result;
};
function direction(target, origin, result) {
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(target, origin, result);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
    return result;
}
function tangentDirection(target, origin, up, result) {
    result = direction(target, origin, result);
    // orthogonalize
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(result, up, result);
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(up, result, result);
    return result;
}
const toPreviousScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const toNextScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const forwardScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const vertexUpScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cosine90 = 0.0;
const cosine180 = -1.0;
function computeVertexMiterNormal(previousBottom, vertexBottom, vertexTop, nextBottom, result) {
    const up = direction(vertexTop, vertexBottom, vertexUpScratch);
    // Compute vectors pointing towards neighboring points but tangent to this point on the ellipsoid
    const toPrevious = tangentDirection(previousBottom, vertexBottom, up, toPreviousScratch);
    const toNext = tangentDirection(nextBottom, vertexBottom, up, toNextScratch);
    // Check if tangents are almost opposite - if so, no need to miter.
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(toPrevious, toNext), cosine180, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON5)) {
        result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(up, toPrevious, result);
        result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
        return result;
    }
    // Average directions to previous and to next in the plane of Up
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(toNext, toPrevious, result);
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
    // Flip the normal if it isn't pointing roughly bound right (aka if forward is pointing more "backwards")
    const forward = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(up, result, forwardScratch);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(toNext, forward) < cosine90) {
        result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].negate(result, result);
    }
    return result;
}
const XZ_PLANE = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPointNormal(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Y);
const previousBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const vertexBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const vertexTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const nextBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const vertexNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const intersectionScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cartographicScratch0 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cartographicScratch1 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const cartographicIntersectionScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * Computes shadow volumes for the ground polyline, consisting of its vertices, indices, and a bounding sphere.
 * Vertices are "fat," packing all the data needed in each volume to describe a line on terrain or 3D Tiles.
 * Should not be called independent of {@link GroundPolylinePrimitive}.
 *
 * @param {GroundPolylineGeometry} groundPolylineGeometry
 * @private
 */ GroundPolylineGeometry.createGeometry = function(groundPolylineGeometry) {
    const compute2dAttributes = !groundPolylineGeometry._scene3DOnly;
    let loop = groundPolylineGeometry.loop;
    const ellipsoid = groundPolylineGeometry._ellipsoid;
    const granularity = groundPolylineGeometry.granularity;
    const arcType = groundPolylineGeometry.arcType;
    const projection = new PROJECTIONS[groundPolylineGeometry._projectionIndex](ellipsoid);
    const minHeight = WALL_INITIAL_MIN_HEIGHT;
    const maxHeight = WALL_INITIAL_MAX_HEIGHT;
    let index;
    let i;
    const positions = groundPolylineGeometry._positions;
    const positionsLength = positions.length;
    if (positionsLength === 2) {
        loop = false;
    }
    // Split positions across the IDL and the Prime Meridian as well.
    // Split across prime meridian because very large geometries crossing the Prime Meridian but not the IDL
    // may get split by the plane of IDL + Prime Meridian.
    let p0;
    let p1;
    let c0;
    let c1;
    const rhumbLine = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidRhumbLine$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](undefined, undefined, ellipsoid);
    let intersection;
    let intersectionCartographic;
    let intersectionLongitude;
    const splitPositions = [
        positions[0]
    ];
    for(i = 0; i < positionsLength - 1; i++){
        p0 = positions[i];
        p1 = positions[i + 1];
        intersection = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IntersectionTests$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].lineSegmentPlane(p0, p1, XZ_PLANE, intersectionScratch);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(intersection) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p1, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7)) {
            if (groundPolylineGeometry.arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC) {
                splitPositions.push(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(intersection));
            } else if (groundPolylineGeometry.arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
                intersectionLongitude = ellipsoid.cartesianToCartographic(intersection, cartographicScratch0).longitude;
                c0 = ellipsoid.cartesianToCartographic(p0, cartographicScratch0);
                c1 = ellipsoid.cartesianToCartographic(p1, cartographicScratch1);
                rhumbLine.setEndPoints(c0, c1);
                intersectionCartographic = rhumbLine.findIntersectionWithLongitude(intersectionLongitude, cartographicIntersectionScratch);
                intersection = ellipsoid.cartographicToCartesian(intersectionCartographic, intersectionScratch);
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(intersection) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p1, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7)) {
                    splitPositions.push(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(intersection));
                }
            }
        }
        splitPositions.push(p1);
    }
    if (loop) {
        p0 = positions[positionsLength - 1];
        p1 = positions[0];
        intersection = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$IntersectionTests$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].lineSegmentPlane(p0, p1, XZ_PLANE, intersectionScratch);
        if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(intersection) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p1, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7)) {
            if (groundPolylineGeometry.arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].GEODESIC) {
                splitPositions.push(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(intersection));
            } else if (groundPolylineGeometry.arcType === __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ArcType$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].RHUMB) {
                intersectionLongitude = ellipsoid.cartesianToCartographic(intersection, cartographicScratch0).longitude;
                c0 = ellipsoid.cartesianToCartographic(p0, cartographicScratch0);
                c1 = ellipsoid.cartesianToCartographic(p1, cartographicScratch1);
                rhumbLine.setEndPoints(c0, c1);
                intersectionCartographic = rhumbLine.findIntersectionWithLongitude(intersectionLongitude, cartographicIntersectionScratch);
                intersection = ellipsoid.cartographicToCartesian(intersectionCartographic, intersectionScratch);
                if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(intersection) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(intersection, p1, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON7)) {
                    splitPositions.push(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(intersection));
                }
            }
        }
    }
    let cartographicsLength = splitPositions.length;
    let cartographics = new Array(cartographicsLength);
    for(i = 0; i < cartographicsLength; i++){
        const cartographic = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(splitPositions[i], ellipsoid);
        cartographic.height = 0.0;
        cartographics[i] = cartographic;
    }
    cartographics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$arrayRemoveDuplicates$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(cartographics, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon);
    cartographicsLength = cartographics.length;
    if (cartographicsLength < 2) {
        return undefined;
    }
    /**** Build heap-side arrays for positions, interpolated cartographics, and normals from which to compute vertices ****/ // We build a "wall" and then decompose it into separately connected component "volumes" because we need a lot
    // of information about the wall. Also, this simplifies interpolation.
    // Convention: "next" and "end" are locally forward to each segment of the wall,
    // and we are computing normals pointing towards the local right side of the vertices in each segment.
    const cartographicsArray = [];
    const normalsArray = [];
    const bottomPositionsArray = [];
    const topPositionsArray = [];
    let previousBottom = previousBottomScratch;
    let vertexBottom = vertexBottomScratch;
    let vertexTop = vertexTopScratch;
    let nextBottom = nextBottomScratch;
    let vertexNormal = vertexNormalScratch;
    // First point - either loop or attach a "perpendicular" normal
    const startCartographic = cartographics[0];
    const nextCartographic = cartographics[1];
    const prestartCartographic = cartographics[cartographicsLength - 1];
    previousBottom = getPosition(ellipsoid, prestartCartographic, minHeight, previousBottom);
    nextBottom = getPosition(ellipsoid, nextCartographic, minHeight, nextBottom);
    vertexBottom = getPosition(ellipsoid, startCartographic, minHeight, vertexBottom);
    vertexTop = getPosition(ellipsoid, startCartographic, maxHeight, vertexTop);
    if (loop) {
        vertexNormal = computeVertexMiterNormal(previousBottom, vertexBottom, vertexTop, nextBottom, vertexNormal);
    } else {
        vertexNormal = computeRightNormal(startCartographic, nextCartographic, maxHeight, ellipsoid, vertexNormal);
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexNormal, normalsArray, 0);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexBottom, bottomPositionsArray, 0);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexTop, topPositionsArray, 0);
    cartographicsArray.push(startCartographic.latitude);
    cartographicsArray.push(startCartographic.longitude);
    interpolateSegment(startCartographic, nextCartographic, minHeight, maxHeight, granularity, arcType, ellipsoid, normalsArray, bottomPositionsArray, topPositionsArray, cartographicsArray);
    // All inbetween points
    for(i = 1; i < cartographicsLength - 1; ++i){
        previousBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(vertexBottom, previousBottom);
        vertexBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(nextBottom, vertexBottom);
        const vertexCartographic = cartographics[i];
        getPosition(ellipsoid, vertexCartographic, maxHeight, vertexTop);
        getPosition(ellipsoid, cartographics[i + 1], minHeight, nextBottom);
        computeVertexMiterNormal(previousBottom, vertexBottom, vertexTop, nextBottom, vertexNormal);
        index = normalsArray.length;
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexNormal, normalsArray, index);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexBottom, bottomPositionsArray, index);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexTop, topPositionsArray, index);
        cartographicsArray.push(vertexCartographic.latitude);
        cartographicsArray.push(vertexCartographic.longitude);
        interpolateSegment(cartographics[i], cartographics[i + 1], minHeight, maxHeight, granularity, arcType, ellipsoid, normalsArray, bottomPositionsArray, topPositionsArray, cartographicsArray);
    }
    // Last point - either loop or attach a normal "perpendicular" to the wall.
    const endCartographic = cartographics[cartographicsLength - 1];
    const preEndCartographic = cartographics[cartographicsLength - 2];
    vertexBottom = getPosition(ellipsoid, endCartographic, minHeight, vertexBottom);
    vertexTop = getPosition(ellipsoid, endCartographic, maxHeight, vertexTop);
    if (loop) {
        const postEndCartographic = cartographics[0];
        previousBottom = getPosition(ellipsoid, preEndCartographic, minHeight, previousBottom);
        nextBottom = getPosition(ellipsoid, postEndCartographic, minHeight, nextBottom);
        vertexNormal = computeVertexMiterNormal(previousBottom, vertexBottom, vertexTop, nextBottom, vertexNormal);
    } else {
        vertexNormal = computeRightNormal(preEndCartographic, endCartographic, maxHeight, ellipsoid, vertexNormal);
    }
    index = normalsArray.length;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexNormal, normalsArray, index);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexBottom, bottomPositionsArray, index);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(vertexTop, topPositionsArray, index);
    cartographicsArray.push(endCartographic.latitude);
    cartographicsArray.push(endCartographic.longitude);
    if (loop) {
        interpolateSegment(endCartographic, startCartographic, minHeight, maxHeight, granularity, arcType, ellipsoid, normalsArray, bottomPositionsArray, topPositionsArray, cartographicsArray);
        index = normalsArray.length;
        for(i = 0; i < 3; ++i){
            normalsArray[index + i] = normalsArray[i];
            bottomPositionsArray[index + i] = bottomPositionsArray[i];
            topPositionsArray[index + i] = topPositionsArray[i];
        }
        cartographicsArray.push(startCartographic.latitude);
        cartographicsArray.push(startCartographic.longitude);
    }
    return generateGeometryAttributes(loop, projection, bottomPositionsArray, topPositionsArray, normalsArray, cartographicsArray, compute2dAttributes);
};
// If the end normal angle is too steep compared to the direction of the line segment,
// "break" the miter by rotating the normal 90 degrees around the "up" direction at the point
// For ultra precision we would want to project into a plane, but in practice this is sufficient.
const lineDirectionScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const matrix3Scratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const quaternionScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function breakMiter(endGeometryNormal, startBottom, endBottom, endTop) {
    const lineDirection = direction(endBottom, startBottom, lineDirectionScratch);
    const dot = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(lineDirection, endGeometryNormal);
    if (dot > MITER_BREAK_SMALL || dot < MITER_BREAK_LARGE) {
        const vertexUp = direction(endTop, endBottom, vertexUpScratch);
        const angle = dot < MITER_BREAK_LARGE ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO : -__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO;
        const quaternion = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Quaternion$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromAxisAngle(vertexUp, angle, quaternionScratch);
        const rotationMatrix = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromQuaternion(quaternion, matrix3Scratch);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByVector(rotationMatrix, endGeometryNormal, endGeometryNormal);
        return true;
    }
    return false;
}
const endPosCartographicScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const normalStartpointScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const normalEndpointScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function projectNormal(projection, cartographic, normal, projectedPosition, result) {
    const position = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].toCartesian(cartographic, projection._ellipsoid, normalStartpointScratch);
    let normalEndpoint = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(position, normal, normalEndpointScratch);
    let flipNormal = false;
    const ellipsoid = projection._ellipsoid;
    let normalEndpointCartographic = ellipsoid.cartesianToCartographic(normalEndpoint, endPosCartographicScratch);
    // If normal crosses the IDL, go the other way and flip the result.
    // In practice this almost never happens because the cartographic start
    // and end points of each segment are "nudged" to be on the same side
    // of the IDL and slightly away from the IDL.
    if (Math.abs(cartographic.longitude - normalEndpointCartographic.longitude) > __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO) {
        flipNormal = true;
        normalEndpoint = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(position, normal, normalEndpointScratch);
        normalEndpointCartographic = ellipsoid.cartesianToCartographic(normalEndpoint, endPosCartographicScratch);
    }
    normalEndpointCartographic.height = 0.0;
    const normalEndpointProjected = projection.project(normalEndpointCartographic, result);
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(normalEndpointProjected, projectedPosition, result);
    result.z = 0.0;
    result = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(result, result);
    if (flipNormal) {
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].negate(result, result);
    }
    return result;
}
const adjustHeightNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const adjustHeightOffsetScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function adjustHeights(bottom, top, minHeight, maxHeight, adjustHeightBottom, adjustHeightTop) {
    // bottom and top should be at WALL_INITIAL_MIN_HEIGHT and WALL_INITIAL_MAX_HEIGHT, respectively
    const adjustHeightNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(top, bottom, adjustHeightNormalScratch);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(adjustHeightNormal, adjustHeightNormal);
    const distanceForBottom = minHeight - WALL_INITIAL_MIN_HEIGHT;
    let adjustHeightOffset = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(adjustHeightNormal, distanceForBottom, adjustHeightOffsetScratch);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(bottom, adjustHeightOffset, adjustHeightBottom);
    const distanceForTop = maxHeight - WALL_INITIAL_MAX_HEIGHT;
    adjustHeightOffset = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(adjustHeightNormal, distanceForTop, adjustHeightOffsetScratch);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(top, adjustHeightOffset, adjustHeightTop);
}
const nudgeDirectionScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function nudgeXZ(start, end) {
    const startToXZdistance = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getPointDistance(XZ_PLANE, start);
    const endToXZdistance = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getPointDistance(XZ_PLANE, end);
    let offset = nudgeDirectionScratch;
    // Larger epsilon than what's used in GeometryPipeline, a centimeter in world space
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(startToXZdistance, 0.0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON2)) {
        offset = direction(end, start, offset);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(offset, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON2, offset);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(start, offset, start);
    } else if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(endToXZdistance, 0.0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON2)) {
        offset = direction(start, end, offset);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(offset, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON2, offset);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(end, offset, end);
    }
}
// "Nudge" cartographic coordinates so start and end are on the same side of the IDL.
// Nudge amounts are tiny, basically just an IDL flip.
// Only used for 2D/CV.
function nudgeCartographic(start, end) {
    const absStartLon = Math.abs(start.longitude);
    const absEndLon = Math.abs(end.longitude);
    if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(absStartLon, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON11)) {
        const endSign = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].sign(end.longitude);
        start.longitude = endSign * (absStartLon - __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON11);
        return 1;
    } else if (__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(absEndLon, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON11)) {
        const startSign = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].sign(start.longitude);
        end.longitude = startSign * (absEndLon - __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON11);
        return 2;
    }
    return 0;
}
const startCartographicScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const endCartographicScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentStartTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentEndTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentStartBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentEndBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentStartNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentEndNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const getHeightCartographics = [
    startCartographicScratch,
    endCartographicScratch
];
const getHeightRectangleScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const adjustHeightStartTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const adjustHeightEndTopScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const adjustHeightStartBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const adjustHeightEndBottomScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentStart2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentEnd2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentStartNormal2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const segmentEndNormal2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const offsetScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const startUpScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const endUpScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const rightScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const startPlaneNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const endPlaneNormalScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const encodeScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EncodedCartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const encodeScratch2D = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EncodedCartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const forwardOffset2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const right2DScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const normalNudgeScratch = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchBoundingSpheres = [
    new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
    new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]()
];
// Winding order is reversed so each segment's volume is inside-out
const REFERENCE_INDICES = [
    0,
    2,
    1,
    0,
    3,
    2,
    0,
    7,
    3,
    0,
    4,
    7,
    0,
    5,
    4,
    0,
    1,
    5,
    5,
    7,
    4,
    5,
    6,
    7,
    5,
    2,
    6,
    5,
    1,
    2,
    3,
    6,
    2,
    3,
    7,
    6
];
const REFERENCE_INDICES_LENGTH = REFERENCE_INDICES.length;
// Decompose the "wall" into a series of shadow volumes.
// Each shadow volume's vertices encode a description of the line it contains,
// including mitering planes at the end points, a plane along the line itself,
// and attributes for computing length-wise texture coordinates.
function generateGeometryAttributes(loop, projection, bottomPositionsArray, topPositionsArray, normalsArray, cartographicsArray, compute2dAttributes) {
    let i;
    let index;
    const ellipsoid = projection._ellipsoid;
    // Each segment will have 8 vertices
    const segmentCount = bottomPositionsArray.length / 3 - 1;
    const vertexCount = segmentCount * 8;
    const arraySizeVec4 = vertexCount * 4;
    const indexCount = segmentCount * 36;
    const indices = vertexCount > 65535 ? new Uint32Array(indexCount) : new Uint16Array(indexCount);
    const positionsArray = new Float64Array(vertexCount * 3);
    const startHiAndForwardOffsetX = new Float32Array(arraySizeVec4);
    const startLoAndForwardOffsetY = new Float32Array(arraySizeVec4);
    const startNormalAndForwardOffsetZ = new Float32Array(arraySizeVec4);
    const endNormalAndTextureCoordinateNormalizationX = new Float32Array(arraySizeVec4);
    const rightNormalAndTextureCoordinateNormalizationY = new Float32Array(arraySizeVec4);
    let startHiLo2D;
    let offsetAndRight2D;
    let startEndNormals2D;
    let texcoordNormalization2D;
    if (compute2dAttributes) {
        startHiLo2D = new Float32Array(arraySizeVec4);
        offsetAndRight2D = new Float32Array(arraySizeVec4);
        startEndNormals2D = new Float32Array(arraySizeVec4);
        texcoordNormalization2D = new Float32Array(vertexCount * 2);
    }
    /*** Compute total lengths for texture coordinate normalization ***/ // 2D
    const cartographicsLength = cartographicsArray.length / 2;
    let length2D = 0.0;
    const startCartographic = startCartographicScratch;
    startCartographic.height = 0.0;
    const endCartographic = endCartographicScratch;
    endCartographic.height = 0.0;
    let segmentStartCartesian = segmentStartTopScratch;
    let segmentEndCartesian = segmentEndTopScratch;
    if (compute2dAttributes) {
        index = 0;
        for(i = 1; i < cartographicsLength; i++){
            // Don't clone anything from previous segment b/c possible IDL touch
            startCartographic.latitude = cartographicsArray[index];
            startCartographic.longitude = cartographicsArray[index + 1];
            endCartographic.latitude = cartographicsArray[index + 2];
            endCartographic.longitude = cartographicsArray[index + 3];
            segmentStartCartesian = projection.project(startCartographic, segmentStartCartesian);
            segmentEndCartesian = projection.project(endCartographic, segmentEndCartesian);
            length2D += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].distance(segmentStartCartesian, segmentEndCartesian);
            index += 2;
        }
    }
    // 3D
    const positionsLength = topPositionsArray.length / 3;
    segmentEndCartesian = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(topPositionsArray, 0, segmentEndCartesian);
    let length3D = 0.0;
    index = 3;
    for(i = 1; i < positionsLength; i++){
        segmentStartCartesian = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(segmentEndCartesian, segmentStartCartesian);
        segmentEndCartesian = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(topPositionsArray, index, segmentEndCartesian);
        length3D += __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].distance(segmentStartCartesian, segmentEndCartesian);
        index += 3;
    }
    /*** Generate segments ***/ let j;
    index = 3;
    let cartographicsIndex = 0;
    let vec2sWriteIndex = 0;
    let vec3sWriteIndex = 0;
    let vec4sWriteIndex = 0;
    let miterBroken = false;
    let endBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(bottomPositionsArray, 0, segmentEndBottomScratch);
    let endTop = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(topPositionsArray, 0, segmentEndTopScratch);
    let endGeometryNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(normalsArray, 0, segmentEndNormalScratch);
    if (loop) {
        const preEndBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(bottomPositionsArray, bottomPositionsArray.length - 6, segmentStartBottomScratch);
        if (breakMiter(endGeometryNormal, preEndBottom, endBottom, endTop)) {
            // Miter broken as if for the last point in the loop, needs to be inverted for first point (clone of endBottom)
            endGeometryNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].negate(endGeometryNormal, endGeometryNormal);
        }
    }
    let lengthSoFar3D = 0.0;
    let lengthSoFar2D = 0.0;
    // For translating bounding volume
    let sumHeights = 0.0;
    for(i = 0; i < segmentCount; i++){
        const startBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(endBottom, segmentStartBottomScratch);
        const startTop = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(endTop, segmentStartTopScratch);
        let startGeometryNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(endGeometryNormal, segmentStartNormalScratch);
        if (miterBroken) {
            startGeometryNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].negate(startGeometryNormal, startGeometryNormal);
        }
        endBottom = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(bottomPositionsArray, index, segmentEndBottomScratch);
        endTop = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(topPositionsArray, index, segmentEndTopScratch);
        endGeometryNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(normalsArray, index, segmentEndNormalScratch);
        miterBroken = breakMiter(endGeometryNormal, startBottom, endBottom, endTop);
        // 2D - don't clone anything from previous segment b/c possible IDL touch
        startCartographic.latitude = cartographicsArray[cartographicsIndex];
        startCartographic.longitude = cartographicsArray[cartographicsIndex + 1];
        endCartographic.latitude = cartographicsArray[cartographicsIndex + 2];
        endCartographic.longitude = cartographicsArray[cartographicsIndex + 3];
        let start2D;
        let end2D;
        let startGeometryNormal2D;
        let endGeometryNormal2D;
        if (compute2dAttributes) {
            const nudgeResult = nudgeCartographic(startCartographic, endCartographic);
            start2D = projection.project(startCartographic, segmentStart2DScratch);
            end2D = projection.project(endCartographic, segmentEnd2DScratch);
            const direction2D = direction(end2D, start2D, forwardOffset2DScratch);
            direction2D.y = Math.abs(direction2D.y);
            startGeometryNormal2D = segmentStartNormal2DScratch;
            endGeometryNormal2D = segmentEndNormal2DScratch;
            if (nudgeResult === 0 || __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction2D, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Y) > MITER_BREAK_SMALL) {
                // No nudge - project the original normal
                // Or, if the line's angle relative to the IDL is very acute,
                // in which case snapping will produce oddly shaped volumes.
                startGeometryNormal2D = projectNormal(projection, startCartographic, startGeometryNormal, start2D, segmentStartNormal2DScratch);
                endGeometryNormal2D = projectNormal(projection, endCartographic, endGeometryNormal, end2D, segmentEndNormal2DScratch);
            } else if (nudgeResult === 1) {
                // Start is close to IDL - snap start normal to align with IDL
                endGeometryNormal2D = projectNormal(projection, endCartographic, endGeometryNormal, end2D, segmentEndNormal2DScratch);
                startGeometryNormal2D.x = 0.0;
                // If start longitude is negative and end longitude is less negative, relative right is unit -Y
                // If start longitude is positive and end longitude is less positive, relative right is unit +Y
                startGeometryNormal2D.y = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].sign(startCartographic.longitude - Math.abs(endCartographic.longitude));
                startGeometryNormal2D.z = 0.0;
            } else {
                // End is close to IDL - snap end normal to align with IDL
                startGeometryNormal2D = projectNormal(projection, startCartographic, startGeometryNormal, start2D, segmentStartNormal2DScratch);
                endGeometryNormal2D.x = 0.0;
                // If end longitude is negative and start longitude is less negative, relative right is unit Y
                // If end longitude is positive and start longitude is less positive, relative right is unit -Y
                endGeometryNormal2D.y = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].sign(startCartographic.longitude - endCartographic.longitude);
                endGeometryNormal2D.z = 0.0;
            }
        }
        /****************************************
     * Geometry descriptors of a "line on terrain,"
     * as opposed to the "shadow volume used to draw
     * the line on terrain":
     * - position of start + offset to end
     * - start, end, and right-facing planes
     * - encoded texture coordinate offsets
     ****************************************/ /* 3D */ const segmentLength3D = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].distance(startTop, endTop);
        const encodedStart = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EncodedCartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(startBottom, encodeScratch);
        const forwardOffset = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(endBottom, startBottom, offsetScratch);
        const forward = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(forwardOffset, rightScratch);
        let startUp = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(startTop, startBottom, startUpScratch);
        startUp = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(startUp, startUp);
        let rightNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(forward, startUp, rightScratch);
        rightNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(rightNormal, rightNormal);
        let startPlaneNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(startUp, startGeometryNormal, startPlaneNormalScratch);
        startPlaneNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(startPlaneNormal, startPlaneNormal);
        let endUp = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(endTop, endBottom, endUpScratch);
        endUp = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(endUp, endUp);
        let endPlaneNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(endGeometryNormal, endUp, endPlaneNormalScratch);
        endPlaneNormal = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(endPlaneNormal, endPlaneNormal);
        const texcoordNormalization3DX = segmentLength3D / length3D;
        const texcoordNormalization3DY = lengthSoFar3D / length3D;
        /* 2D */ let segmentLength2D = 0.0;
        let encodedStart2D;
        let forwardOffset2D;
        let right2D;
        let texcoordNormalization2DX = 0.0;
        let texcoordNormalization2DY = 0.0;
        if (compute2dAttributes) {
            segmentLength2D = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].distance(start2D, end2D);
            encodedStart2D = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EncodedCartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartesian(start2D, encodeScratch2D);
            forwardOffset2D = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(end2D, start2D, forwardOffset2DScratch);
            // Right direction is just forward direction rotated by -90 degrees around Z
            // Similarly with plane normals
            right2D = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(forwardOffset2D, right2DScratch);
            const swap = right2D.x;
            right2D.x = right2D.y;
            right2D.y = -swap;
            texcoordNormalization2DX = segmentLength2D / length2D;
            texcoordNormalization2DY = lengthSoFar2D / length2D;
        }
        /** Pack **/ for(j = 0; j < 8; j++){
            const vec4Index = vec4sWriteIndex + j * 4;
            const vec2Index = vec2sWriteIndex + j * 2;
            const wIndex = vec4Index + 3;
            // Encode sidedness of vertex relative to right plane in texture coordinate normalization X,
            // whether vertex is top or bottom of volume in sign/magnitude of normalization Y.
            const rightPlaneSide = j < 4 ? 1.0 : -1.0;
            const topBottomSide = j === 2 || j === 3 || j === 6 || j === 7 ? 1.0 : -1.0;
            // 3D
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(encodedStart.high, startHiAndForwardOffsetX, vec4Index);
            startHiAndForwardOffsetX[wIndex] = forwardOffset.x;
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(encodedStart.low, startLoAndForwardOffsetY, vec4Index);
            startLoAndForwardOffsetY[wIndex] = forwardOffset.y;
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(startPlaneNormal, startNormalAndForwardOffsetZ, vec4Index);
            startNormalAndForwardOffsetZ[wIndex] = forwardOffset.z;
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(endPlaneNormal, endNormalAndTextureCoordinateNormalizationX, vec4Index);
            endNormalAndTextureCoordinateNormalizationX[wIndex] = texcoordNormalization3DX * rightPlaneSide;
            __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(rightNormal, rightNormalAndTextureCoordinateNormalizationY, vec4Index);
            let texcoordNormalization = texcoordNormalization3DY * topBottomSide;
            if (texcoordNormalization === 0.0 && topBottomSide < 0.0) {
                texcoordNormalization = 9.0; // some value greater than 1.0
            }
            rightNormalAndTextureCoordinateNormalizationY[wIndex] = texcoordNormalization;
            // 2D
            if (compute2dAttributes) {
                startHiLo2D[vec4Index] = encodedStart2D.high.x;
                startHiLo2D[vec4Index + 1] = encodedStart2D.high.y;
                startHiLo2D[vec4Index + 2] = encodedStart2D.low.x;
                startHiLo2D[vec4Index + 3] = encodedStart2D.low.y;
                startEndNormals2D[vec4Index] = -startGeometryNormal2D.y;
                startEndNormals2D[vec4Index + 1] = startGeometryNormal2D.x;
                startEndNormals2D[vec4Index + 2] = endGeometryNormal2D.y;
                startEndNormals2D[vec4Index + 3] = -endGeometryNormal2D.x;
                offsetAndRight2D[vec4Index] = forwardOffset2D.x;
                offsetAndRight2D[vec4Index + 1] = forwardOffset2D.y;
                offsetAndRight2D[vec4Index + 2] = right2D.x;
                offsetAndRight2D[vec4Index + 3] = right2D.y;
                texcoordNormalization2D[vec2Index] = texcoordNormalization2DX * rightPlaneSide;
                texcoordNormalization = texcoordNormalization2DY * topBottomSide;
                if (texcoordNormalization === 0.0 && topBottomSide < 0.0) {
                    texcoordNormalization = 9.0; // some value greater than 1.0
                }
                texcoordNormalization2D[vec2Index + 1] = texcoordNormalization;
            }
        }
        // Adjust height of volume in 3D
        const adjustHeightStartBottom = adjustHeightStartBottomScratch;
        const adjustHeightEndBottom = adjustHeightEndBottomScratch;
        const adjustHeightStartTop = adjustHeightStartTopScratch;
        const adjustHeightEndTop = adjustHeightEndTopScratch;
        const getHeightsRectangle = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromCartographicArray(getHeightCartographics, getHeightRectangleScratch);
        const minMaxHeights = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ApproximateTerrainHeights$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getMinimumMaximumHeights(getHeightsRectangle, ellipsoid);
        const minHeight = minMaxHeights.minimumTerrainHeight;
        const maxHeight = minMaxHeights.maximumTerrainHeight;
        // Sum using abs() to properly account for negative eleavtions in calculating bounding sphere radius
        sumHeights += Math.abs(minHeight);
        sumHeights += Math.abs(maxHeight);
        adjustHeights(startBottom, startTop, minHeight, maxHeight, adjustHeightStartBottom, adjustHeightStartTop);
        adjustHeights(endBottom, endTop, minHeight, maxHeight, adjustHeightEndBottom, adjustHeightEndTop);
        // Nudge the positions away from the "polyline" a little bit to prevent errors in GeometryPipeline
        let normalNudge = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(rightNormal, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON5, normalNudgeScratch);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightStartBottom, normalNudge, adjustHeightStartBottom);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightEndBottom, normalNudge, adjustHeightEndBottom);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightStartTop, normalNudge, adjustHeightStartTop);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightEndTop, normalNudge, adjustHeightEndTop);
        // If the segment is very close to the XZ plane, nudge the vertices slightly to avoid touching it.
        nudgeXZ(adjustHeightStartBottom, adjustHeightEndBottom);
        nudgeXZ(adjustHeightStartTop, adjustHeightEndTop);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightStartBottom, positionsArray, vec3sWriteIndex);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightEndBottom, positionsArray, vec3sWriteIndex + 3);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightEndTop, positionsArray, vec3sWriteIndex + 6);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightStartTop, positionsArray, vec3sWriteIndex + 9);
        normalNudge = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(rightNormal, -2.0 * __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON5, normalNudgeScratch);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightStartBottom, normalNudge, adjustHeightStartBottom);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightEndBottom, normalNudge, adjustHeightEndBottom);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightStartTop, normalNudge, adjustHeightStartTop);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(adjustHeightEndTop, normalNudge, adjustHeightEndTop);
        nudgeXZ(adjustHeightStartBottom, adjustHeightEndBottom);
        nudgeXZ(adjustHeightStartTop, adjustHeightEndTop);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightStartBottom, positionsArray, vec3sWriteIndex + 12);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightEndBottom, positionsArray, vec3sWriteIndex + 15);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightEndTop, positionsArray, vec3sWriteIndex + 18);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(adjustHeightStartTop, positionsArray, vec3sWriteIndex + 21);
        cartographicsIndex += 2;
        index += 3;
        vec2sWriteIndex += 16;
        vec3sWriteIndex += 24;
        vec4sWriteIndex += 32;
        lengthSoFar3D += segmentLength3D;
        lengthSoFar2D += segmentLength2D;
    }
    index = 0;
    let indexOffset = 0;
    for(i = 0; i < segmentCount; i++){
        for(j = 0; j < REFERENCE_INDICES_LENGTH; j++){
            indices[index + j] = REFERENCE_INDICES[j] + indexOffset;
        }
        indexOffset += 8;
        index += REFERENCE_INDICES_LENGTH;
    }
    const boundingSpheres = scratchBoundingSpheres;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromVertices(bottomPositionsArray, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO, 3, boundingSpheres[0]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromVertices(topPositionsArray, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO, 3, boundingSpheres[1]);
    const boundingSphere = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromBoundingSpheres(boundingSpheres);
    // Adjust bounding sphere height and radius to cover more of the volume
    boundingSphere.radius += sumHeights / (segmentCount * 2.0);
    const attributes = {
        position: new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].DOUBLE,
            componentsPerAttribute: 3,
            normalize: false,
            values: positionsArray
        }),
        startHiAndForwardOffsetX: getVec4GeometryAttribute(startHiAndForwardOffsetX),
        startLoAndForwardOffsetY: getVec4GeometryAttribute(startLoAndForwardOffsetY),
        startNormalAndForwardOffsetZ: getVec4GeometryAttribute(startNormalAndForwardOffsetZ),
        endNormalAndTextureCoordinateNormalizationX: getVec4GeometryAttribute(endNormalAndTextureCoordinateNormalizationX),
        rightNormalAndTextureCoordinateNormalizationY: getVec4GeometryAttribute(rightNormalAndTextureCoordinateNormalizationY)
    };
    if (compute2dAttributes) {
        attributes.startHiLo2D = getVec4GeometryAttribute(startHiLo2D);
        attributes.offsetAndRight2D = getVec4GeometryAttribute(offsetAndRight2D);
        attributes.startEndNormals2D = getVec4GeometryAttribute(startEndNormals2D);
        attributes.texcoordNormalization2D = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
            componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
            componentsPerAttribute: 2,
            normalize: false,
            values: texcoordNormalization2D
        });
    }
    return new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Geometry$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
        attributes: attributes,
        indices: indices,
        boundingSphere: boundingSphere
    });
}
function getVec4GeometryAttribute(typedArray) {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$GeometryAttribute$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]({
        componentDatatype: __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$ComponentDatatype$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].FLOAT,
        componentsPerAttribute: 4,
        normalize: false,
        values: typedArray
    });
}
/**
 * Approximates an ellipsoid-tangent vector in 2D by projecting the end point into 2D.
 * Exposed for testing.
 *
 * @param {MapProjection} projection Map Projection for projecting coordinates to 2D.
 * @param {Cartographic} cartographic The cartographic origin point of the normal.
 *   Used to check if the normal crosses the IDL during projection.
 * @param {Cartesian3} normal The normal in 3D.
 * @param {Cartesian3} projectedPosition The projected origin point of the normal in 2D.
 * @param {Cartesian3} result Result parameter on which to store the projected normal.
 * @private
 */ GroundPolylineGeometry._projectNormal = projectNormal;
const __TURBOPACK__default__export__ = GroundPolylineGeometry;
}),
]);

//# sourceMappingURL=0f661_%40cesium_engine_Source_Core_GroundPolylineGeometry_af84b125.js.map