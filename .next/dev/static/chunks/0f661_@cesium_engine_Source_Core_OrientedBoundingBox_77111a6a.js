(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/OrientedBoundingBox.js [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/BoundingSphere.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian2.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartesian3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Cartographic.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Check.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/defined.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/DeveloperError.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Ellipsoid.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/EllipsoidTangentPlane.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Intersect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Intersect.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Interval$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Interval.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Math.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Matrix3.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Matrix4.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Plane.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Desktop/Projects/oxygen_deficit/AI-Based-Urban-Oxygen-Deficit-Prediction-Smart-Plantation-System/node_modules/@cesium/engine/Source/Core/Rectangle.js [app-client] (ecmascript)");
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
/**
 * Creates an instance of an OrientedBoundingBox.
 * An OrientedBoundingBox of some object is a closed and convex rectangular cuboid. It can provide a tighter bounding volume than {@link BoundingSphere} or {@link AxisAlignedBoundingBox} in many cases.
 * @alias OrientedBoundingBox
 * @constructor
 *
 * @param {Cartesian3} [center=Cartesian3.ZERO] The center of the box.
 * @param {Matrix3} [halfAxes=Matrix3.ZERO] The three orthogonal half-axes of the bounding box.
 *                                          Equivalently, the transformation matrix, to rotate and scale a 2x2x2
 *                                          cube centered at the origin.
 *
 *
 * @example
 * // Create an OrientedBoundingBox using a transformation matrix, a position where the box will be translated, and a scale.
 * const center = new Cesium.Cartesian3(1.0, 0.0, 0.0);
 * const halfAxes = Cesium.Matrix3.fromScale(new Cesium.Cartesian3(1.0, 3.0, 2.0), new Cesium.Matrix3());
 *
 * const obb = new Cesium.OrientedBoundingBox(center, halfAxes);
 *
 * @see BoundingSphere
 * @see BoundingRectangle
 */ function OrientedBoundingBox(center, halfAxes) {
    /**
   * The center of the box.
   * @type {Cartesian3}
   * @default {@link Cartesian3.ZERO}
   */ this.center = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO);
    /**
   * The three orthogonal half-axes of the bounding box. Equivalently, the
   * transformation matrix, to rotate and scale a 2x2x2 cube centered at the
   * origin.
   * @type {Matrix3}
   * @default {@link Matrix3.ZERO}
   */ this.halfAxes = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(halfAxes ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO);
}
/**
 * The number of elements used to pack the object into an array.
 * @type {number}
 */ OrientedBoundingBox.packedLength = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength;
/**
 * Stores the provided instance into the provided array.
 *
 * @param {OrientedBoundingBox} value The value to pack.
 * @param {number[]} array The array to pack into.
 * @param {number} [startingIndex=0] The index into the array at which to start packing the elements.
 *
 * @returns {number[]} The array that was packed into
 */ OrientedBoundingBox.pack = function(value, array, startingIndex) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("value", value);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    startingIndex = startingIndex ?? 0;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(value.center, array, startingIndex);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].pack(value.halfAxes, array, startingIndex + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength);
    return array;
};
/**
 * Retrieves an instance from a packed array.
 *
 * @param {number[]} array The packed array.
 * @param {number} [startingIndex=0] The starting index of the element to be unpacked.
 * @param {OrientedBoundingBox} [result] The object into which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if one was not provided.
 */ OrientedBoundingBox.unpack = function(array, startingIndex, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].defined("array", array);
    //>>includeEnd('debug');
    startingIndex = startingIndex ?? 0;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new OrientedBoundingBox();
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, startingIndex, result.center);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].unpack(array, startingIndex + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].packedLength, result.halfAxes);
    return result;
};
const scratchCartesian1 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian2 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian3 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian4 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian5 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesian6 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCovarianceResult = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchEigenResult = {
    unitary: new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
    diagonal: new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]()
};
/**
 * Computes an instance of an OrientedBoundingBox of the given positions.
 * This is an implementation of Stefan Gottschalk's Collision Queries using Oriented Bounding Boxes solution (PHD thesis).
 * Reference: http://gamma.cs.unc.edu/users/gottschalk/main.pdf
 *
 * @param {Cartesian3[]} [positions] List of {@link Cartesian3} points that the bounding box will enclose.
 * @param {OrientedBoundingBox} [result] The object onto which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if one was not provided.
 *
 * @example
 * // Compute an object oriented bounding box enclosing two points.
 * const box = Cesium.OrientedBoundingBox.fromPoints([new Cesium.Cartesian3(2, 0, 0), new Cesium.Cartesian3(-2, 0, 0)]);
 */ OrientedBoundingBox.fromPoints = function(positions, result) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new OrientedBoundingBox();
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(positions) || positions.length === 0) {
        result.halfAxes = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO;
        result.center = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].ZERO;
        return result;
    }
    let i;
    const length = positions.length;
    const meanPoint = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(positions[0], scratchCartesian1);
    for(i = 1; i < length; i++){
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(meanPoint, positions[i], meanPoint);
    }
    const invLength = 1.0 / length;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(meanPoint, invLength, meanPoint);
    let exx = 0.0;
    let exy = 0.0;
    let exz = 0.0;
    let eyy = 0.0;
    let eyz = 0.0;
    let ezz = 0.0;
    let p;
    for(i = 0; i < length; i++){
        p = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(positions[i], meanPoint, scratchCartesian2);
        exx += p.x * p.x;
        exy += p.x * p.y;
        exz += p.x * p.z;
        eyy += p.y * p.y;
        eyz += p.y * p.z;
        ezz += p.z * p.z;
    }
    exx *= invLength;
    exy *= invLength;
    exz *= invLength;
    eyy *= invLength;
    eyz *= invLength;
    ezz *= invLength;
    const covarianceMatrix = scratchCovarianceResult;
    covarianceMatrix[0] = exx;
    covarianceMatrix[1] = exy;
    covarianceMatrix[2] = exz;
    covarianceMatrix[3] = exy;
    covarianceMatrix[4] = eyy;
    covarianceMatrix[5] = eyz;
    covarianceMatrix[6] = exz;
    covarianceMatrix[7] = eyz;
    covarianceMatrix[8] = ezz;
    const eigenDecomposition = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].computeEigenDecomposition(covarianceMatrix, scratchEigenResult);
    const rotation = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(eigenDecomposition.unitary, result.halfAxes);
    let v1 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(rotation, 0, scratchCartesian4);
    let v2 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(rotation, 1, scratchCartesian5);
    let v3 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(rotation, 2, scratchCartesian6);
    let u1 = -Number.MAX_VALUE;
    let u2 = -Number.MAX_VALUE;
    let u3 = -Number.MAX_VALUE;
    let l1 = Number.MAX_VALUE;
    let l2 = Number.MAX_VALUE;
    let l3 = Number.MAX_VALUE;
    for(i = 0; i < length; i++){
        p = positions[i];
        u1 = Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v1, p), u1);
        u2 = Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v2, p), u2);
        u3 = Math.max(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v3, p), u3);
        l1 = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v1, p), l1);
        l2 = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v2, p), l2);
        l3 = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(v3, p), l3);
    }
    v1 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(v1, 0.5 * (l1 + u1), v1);
    v2 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(v2, 0.5 * (l2 + u2), v2);
    v3 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(v3, 0.5 * (l3 + u3), v3);
    const center = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(v1, v2, result.center);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(center, v3, center);
    const scale = scratchCartesian3;
    scale.x = u1 - l1;
    scale.y = u2 - l2;
    scale.z = u3 - l3;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(scale, 0.5, scale);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScale(result.halfAxes, scale, result.halfAxes);
    return result;
};
const scratchOffset = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchScale = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
function fromPlaneExtents(planeOrigin, planeXAxis, planeYAxis, planeZAxis, minimumX, maximumX, minimumY, maximumY, minimumZ, maximumZ, result) {
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(minimumX) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(maximumX) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(minimumY) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(maximumY) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(minimumZ) || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(maximumZ)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("all extents (minimum/maximum X/Y/Z) are required.");
    }
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new OrientedBoundingBox();
    }
    const halfAxes = result.halfAxes;
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].setColumn(halfAxes, 0, planeXAxis, halfAxes);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].setColumn(halfAxes, 1, planeYAxis, halfAxes);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].setColumn(halfAxes, 2, planeZAxis, halfAxes);
    let centerOffset = scratchOffset;
    centerOffset.x = (minimumX + maximumX) / 2.0;
    centerOffset.y = (minimumY + maximumY) / 2.0;
    centerOffset.z = (minimumZ + maximumZ) / 2.0;
    const scale = scratchScale;
    scale.x = (maximumX - minimumX) / 2.0;
    scale.y = (maximumY - minimumY) / 2.0;
    scale.z = (maximumZ - minimumZ) / 2.0;
    const center = result.center;
    centerOffset = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByVector(halfAxes, centerOffset, centerOffset);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(planeOrigin, centerOffset, center);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScale(halfAxes, scale, halfAxes);
    return result;
}
const scratchRectangleCenterCartographic = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchRectangleCenter = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartographicNC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartographicNW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartographicCW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartographicSW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartographicSC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartesianNC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartesianNW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartesianCW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartesianSW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterCartesianSC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterProjectedNC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterProjectedNW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterProjectedCW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterProjectedSW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPerimeterProjectedSC = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPlaneOrigin = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPlaneNormal = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPlaneXAxis = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchHorizonCartesian = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchHorizonProjected = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian2$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchMaxY = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchMinY = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchZ = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPlane = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_X, 0.0);
/**
 * Computes an OrientedBoundingBox that bounds a {@link Rectangle} on the surface of an {@link Ellipsoid}.
 * There are no guarantees about the orientation of the bounding box.
 *
 * @param {Rectangle} rectangle The cartographic rectangle on the surface of the ellipsoid.
 * @param {number} [minimumHeight=0.0] The minimum height (elevation) within the tile.
 * @param {number} [maximumHeight=0.0] The maximum height (elevation) within the tile.
 * @param {Ellipsoid} [ellipsoid=Ellipsoid.default] The ellipsoid on which the rectangle is defined.
 * @param {OrientedBoundingBox} [result] The object onto which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if none was provided.
 *
 * @exception {DeveloperError} rectangle.width must be between 0 and 2 * pi.
 * @exception {DeveloperError} rectangle.height must be between 0 and pi.
 * @exception {DeveloperError} ellipsoid must be an ellipsoid of revolution (<code>radii.x == radii.y</code>)
 */ OrientedBoundingBox.fromRectangle = function(rectangle, minimumHeight, maximumHeight, ellipsoid, result) {
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(rectangle)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("rectangle is required");
    }
    if (rectangle.width < 0.0 || rectangle.width > __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].TWO_PI) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Rectangle width must be between 0 and 2 * pi");
    }
    if (rectangle.height < 0.0 || rectangle.height > __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Rectangle height must be between 0 and pi");
    }
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(ellipsoid) && !__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equalsEpsilon(ellipsoid.radii.x, ellipsoid.radii.y, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON15)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("Ellipsoid must be an ellipsoid of revolution (radii.x == radii.y)");
    }
    //>>includeEnd('debug');
    minimumHeight = minimumHeight ?? 0.0;
    maximumHeight = maximumHeight ?? 0.0;
    ellipsoid = ellipsoid ?? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Ellipsoid$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].default;
    let minX, maxX, minY, maxY, minZ, maxZ, plane;
    if (rectangle.width <= __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI) {
        // The bounding box will be aligned with the tangent plane at the center of the rectangle.
        const tangentPointCartographic = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].center(rectangle, scratchRectangleCenterCartographic);
        const tangentPoint = ellipsoid.cartographicToCartesian(tangentPointCartographic, scratchRectangleCenter);
        const tangentPlane = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$EllipsoidTangentPlane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](tangentPoint, ellipsoid);
        plane = tangentPlane.plane;
        // If the rectangle spans the equator, CW is instead aligned with the equator (because it sticks out the farthest at the equator).
        const lonCenter = tangentPointCartographic.longitude;
        const latCenter = rectangle.south < 0.0 && rectangle.north > 0.0 ? 0.0 : tangentPointCartographic.latitude;
        // Compute XY extents using the rectangle at maximum height
        const perimeterCartographicNC = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(lonCenter, rectangle.north, maximumHeight, scratchPerimeterCartographicNC);
        const perimeterCartographicNW = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(rectangle.west, rectangle.north, maximumHeight, scratchPerimeterCartographicNW);
        const perimeterCartographicCW = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(rectangle.west, latCenter, maximumHeight, scratchPerimeterCartographicCW);
        const perimeterCartographicSW = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(rectangle.west, rectangle.south, maximumHeight, scratchPerimeterCartographicSW);
        const perimeterCartographicSC = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartographic$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(lonCenter, rectangle.south, maximumHeight, scratchPerimeterCartographicSC);
        const perimeterCartesianNC = ellipsoid.cartographicToCartesian(perimeterCartographicNC, scratchPerimeterCartesianNC);
        let perimeterCartesianNW = ellipsoid.cartographicToCartesian(perimeterCartographicNW, scratchPerimeterCartesianNW);
        const perimeterCartesianCW = ellipsoid.cartographicToCartesian(perimeterCartographicCW, scratchPerimeterCartesianCW);
        let perimeterCartesianSW = ellipsoid.cartographicToCartesian(perimeterCartographicSW, scratchPerimeterCartesianSW);
        const perimeterCartesianSC = ellipsoid.cartographicToCartesian(perimeterCartographicSC, scratchPerimeterCartesianSC);
        const perimeterProjectedNC = tangentPlane.projectPointToNearestOnPlane(perimeterCartesianNC, scratchPerimeterProjectedNC);
        const perimeterProjectedNW = tangentPlane.projectPointToNearestOnPlane(perimeterCartesianNW, scratchPerimeterProjectedNW);
        const perimeterProjectedCW = tangentPlane.projectPointToNearestOnPlane(perimeterCartesianCW, scratchPerimeterProjectedCW);
        const perimeterProjectedSW = tangentPlane.projectPointToNearestOnPlane(perimeterCartesianSW, scratchPerimeterProjectedSW);
        const perimeterProjectedSC = tangentPlane.projectPointToNearestOnPlane(perimeterCartesianSC, scratchPerimeterProjectedSC);
        minX = Math.min(perimeterProjectedNW.x, perimeterProjectedCW.x, perimeterProjectedSW.x);
        maxX = -minX; // symmetrical
        maxY = Math.max(perimeterProjectedNW.y, perimeterProjectedNC.y);
        minY = Math.min(perimeterProjectedSW.y, perimeterProjectedSC.y);
        // Compute minimum Z using the rectangle at minimum height, since it will be deeper than the maximum height
        perimeterCartographicNW.height = perimeterCartographicSW.height = minimumHeight;
        perimeterCartesianNW = ellipsoid.cartographicToCartesian(perimeterCartographicNW, scratchPerimeterCartesianNW);
        perimeterCartesianSW = ellipsoid.cartographicToCartesian(perimeterCartographicSW, scratchPerimeterCartesianSW);
        minZ = Math.min(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getPointDistance(plane, perimeterCartesianNW), __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getPointDistance(plane, perimeterCartesianSW));
        maxZ = maximumHeight; // Since the tangent plane touches the surface at height = 0, this is okay
        return fromPlaneExtents(tangentPlane.origin, tangentPlane.xAxis, tangentPlane.yAxis, tangentPlane.zAxis, minX, maxX, minY, maxY, minZ, maxZ, result);
    }
    // Handle the case where rectangle width is greater than PI (wraps around more than half the ellipsoid).
    const fullyAboveEquator = rectangle.south > 0.0;
    const fullyBelowEquator = rectangle.north < 0.0;
    const latitudeNearestToEquator = fullyAboveEquator ? rectangle.south : fullyBelowEquator ? rectangle.north : 0.0;
    const centerLongitude = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Rectangle$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].center(rectangle, scratchRectangleCenterCartographic).longitude;
    // Plane is located at the rectangle's center longitude and the rectangle's latitude that is closest to the equator. It rotates around the Z axis.
    // This results in a better fit than the obb approach for smaller rectangles, which orients with the rectangle's center normal.
    const planeOrigin = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(centerLongitude, latitudeNearestToEquator, maximumHeight, ellipsoid, scratchPlaneOrigin);
    planeOrigin.z = 0.0; // center the plane on the equator to simpify plane normal calculation
    const isPole = Math.abs(planeOrigin.x) < __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON10 && Math.abs(planeOrigin.y) < __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON10;
    const planeNormal = !isPole ? __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(planeOrigin, scratchPlaneNormal) : __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_X;
    const planeYAxis = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Z;
    const planeXAxis = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(planeNormal, planeYAxis, scratchPlaneXAxis);
    plane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromPointNormal(planeOrigin, planeNormal, scratchPlane);
    // Get the horizon point relative to the center. This will be the farthest extent in the plane's X dimension.
    const horizonCartesian = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(centerLongitude + __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].PI_OVER_TWO, latitudeNearestToEquator, maximumHeight, ellipsoid, scratchHorizonCartesian);
    maxX = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].projectPointOntoPlane(plane, horizonCartesian, scratchHorizonProjected), planeXAxis);
    minX = -maxX; // symmetrical
    // Get the min and max Y, using the height that will give the largest extent
    maxY = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(0.0, rectangle.north, fullyBelowEquator ? minimumHeight : maximumHeight, ellipsoid, scratchMaxY).z;
    minY = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(0.0, rectangle.south, fullyAboveEquator ? minimumHeight : maximumHeight, ellipsoid, scratchMinY).z;
    const farZ = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRadians(rectangle.east, latitudeNearestToEquator, maximumHeight, ellipsoid, scratchZ);
    minZ = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Plane$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getPointDistance(plane, farZ);
    maxZ = 0.0; // plane origin starts at maxZ already
    // min and max are local to the plane axes
    return fromPlaneExtents(planeOrigin, planeXAxis, planeYAxis, planeNormal, minX, maxX, minY, maxY, minZ, maxZ, result);
};
/**
 * Computes an OrientedBoundingBox that bounds an affine transformation.
 *
 * @param {Matrix4} transformation The affine transformation.
 * @param {OrientedBoundingBox} [result] The object onto which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if none was provided.
 */ OrientedBoundingBox.fromTransformation = function(transformation, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("transformation", transformation);
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new OrientedBoundingBox();
    }
    result.center = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getTranslation(transformation, result.center);
    result.halfAxes = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getMatrix3(transformation, result.halfAxes);
    result.halfAxes = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByScalar(result.halfAxes, 0.5, result.halfAxes);
    return result;
};
/**
 * Duplicates a OrientedBoundingBox instance.
 *
 * @param {OrientedBoundingBox} box The bounding box to duplicate.
 * @param {OrientedBoundingBox} [result] The object onto which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if none was provided. (Returns undefined if box is undefined)
 */ OrientedBoundingBox.clone = function(box, result) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(box)) {
        return undefined;
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        return new OrientedBoundingBox(box.center, box.halfAxes);
    }
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(box.center, result.center);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(box.halfAxes, result.halfAxes);
    return result;
};
/**
 * Determines which side of a plane the oriented bounding box is located.
 *
 * @param {OrientedBoundingBox} box The oriented bounding box to test.
 * @param {Plane} plane The plane to test against.
 * @returns {Intersect} {@link Intersect.INSIDE} if the entire box is on the side of the plane
 *                      the normal is pointing, {@link Intersect.OUTSIDE} if the entire box is
 *                      on the opposite side, and {@link Intersect.INTERSECTING} if the box
 *                      intersects the plane.
 */ OrientedBoundingBox.intersectPlane = function(box, plane) {
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(box)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("box is required.");
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(plane)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("plane is required.");
    }
    //>>includeEnd('debug');
    const center = box.center;
    const normal = plane.normal;
    const halfAxes = box.halfAxes;
    const normalX = normal.x, normalY = normal.y, normalZ = normal.z;
    // plane is used as if it is its normal; the first three components are assumed to be normalized
    const radEffective = Math.abs(normalX * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN0ROW0] + normalY * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN0ROW1] + normalZ * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN0ROW2]) + Math.abs(normalX * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN1ROW0] + normalY * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN1ROW1] + normalZ * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN1ROW2]) + Math.abs(normalX * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN2ROW0] + normalY * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN2ROW1] + normalZ * halfAxes[__TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].COLUMN2ROW2]);
    const distanceToPlane = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(normal, center) + plane.distance;
    if (distanceToPlane <= -radEffective) {
        // The entire box is on the negative side of the plane normal
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Intersect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].OUTSIDE;
    } else if (distanceToPlane >= radEffective) {
        // The entire box is on the positive side of the plane normal
        return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Intersect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].INSIDE;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Intersect$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].INTERSECTING;
};
const scratchCartesianU = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesianV = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchCartesianW = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchValidAxis2 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchValidAxis3 = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchPPrime = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * Computes the estimated distance squared from the closest point on a bounding box to a point.
 *
 * @param {OrientedBoundingBox} box The box.
 * @param {Cartesian3} cartesian The point
 * @returns {number} The distance squared from the oriented bounding box to the point. Returns 0 if the point is inside the box.
 *
 * @example
 * // Sort bounding boxes from back to front
 * boxes.sort(function(a, b) {
 *     return Cesium.OrientedBoundingBox.distanceSquaredTo(b, camera.positionWC) - Cesium.OrientedBoundingBox.distanceSquaredTo(a, camera.positionWC);
 * });
 */ OrientedBoundingBox.distanceSquaredTo = function(box, cartesian) {
    // See Geometric Tools for Computer Graphics 10.4.2
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(box)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("box is required.");
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(cartesian)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("cartesian is required.");
    }
    //>>includeEnd('debug');
    const offset = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(cartesian, box.center, scratchOffset);
    const halfAxes = box.halfAxes;
    let u = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 0, scratchCartesianU);
    let v = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 1, scratchCartesianV);
    let w = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 2, scratchCartesianW);
    const uHalf = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].magnitude(u);
    const vHalf = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].magnitude(v);
    const wHalf = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].magnitude(w);
    let uValid = true;
    let vValid = true;
    let wValid = true;
    if (uHalf > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divideByScalar(u, uHalf, u);
    } else {
        uValid = false;
    }
    if (vHalf > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divideByScalar(v, vHalf, v);
    } else {
        vValid = false;
    }
    if (wHalf > 0) {
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].divideByScalar(w, wHalf, w);
    } else {
        wValid = false;
    }
    const numberOfDegenerateAxes = !uValid + !vValid + !wValid;
    let validAxis1;
    let validAxis2;
    let validAxis3;
    if (numberOfDegenerateAxes === 1) {
        let degenerateAxis = u;
        validAxis1 = v;
        validAxis2 = w;
        if (!vValid) {
            degenerateAxis = v;
            validAxis1 = u;
        } else if (!wValid) {
            degenerateAxis = w;
            validAxis2 = u;
        }
        validAxis3 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(validAxis1, validAxis2, scratchValidAxis3);
        if (degenerateAxis === u) {
            u = validAxis3;
        } else if (degenerateAxis === v) {
            v = validAxis3;
        } else if (degenerateAxis === w) {
            w = validAxis3;
        }
    } else if (numberOfDegenerateAxes === 2) {
        validAxis1 = u;
        if (vValid) {
            validAxis1 = v;
        } else if (wValid) {
            validAxis1 = w;
        }
        let crossVector = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Y;
        if (crossVector.equalsEpsilon(validAxis1, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Math$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].EPSILON3)) {
            crossVector = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_X;
        }
        validAxis2 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(validAxis1, crossVector, scratchValidAxis2);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(validAxis2, validAxis2);
        validAxis3 = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].cross(validAxis1, validAxis2, scratchValidAxis3);
        __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].normalize(validAxis3, validAxis3);
        if (validAxis1 === u) {
            v = validAxis2;
            w = validAxis3;
        } else if (validAxis1 === v) {
            w = validAxis2;
            u = validAxis3;
        } else if (validAxis1 === w) {
            u = validAxis2;
            v = validAxis3;
        }
    } else if (numberOfDegenerateAxes === 3) {
        u = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_X;
        v = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Y;
        w = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].UNIT_Z;
    }
    const pPrime = scratchPPrime;
    pPrime.x = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(offset, u);
    pPrime.y = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(offset, v);
    pPrime.z = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(offset, w);
    let distanceSquared = 0.0;
    let d;
    if (pPrime.x < -uHalf) {
        d = pPrime.x + uHalf;
        distanceSquared += d * d;
    } else if (pPrime.x > uHalf) {
        d = pPrime.x - uHalf;
        distanceSquared += d * d;
    }
    if (pPrime.y < -vHalf) {
        d = pPrime.y + vHalf;
        distanceSquared += d * d;
    } else if (pPrime.y > vHalf) {
        d = pPrime.y - vHalf;
        distanceSquared += d * d;
    }
    if (pPrime.z < -wHalf) {
        d = pPrime.z + wHalf;
        distanceSquared += d * d;
    } else if (pPrime.z > wHalf) {
        d = pPrime.z - wHalf;
        distanceSquared += d * d;
    }
    return distanceSquared;
};
const scratchCorner = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchToCenter = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * The distances calculated by the vector from the center of the bounding box to position projected onto direction.
 * <br>
 * If you imagine the infinite number of planes with normal direction, this computes the smallest distance to the
 * closest and farthest planes from position that intersect the bounding box.
 *
 * @param {OrientedBoundingBox} box The bounding box to calculate the distance to.
 * @param {Cartesian3} position The position to calculate the distance from.
 * @param {Cartesian3} direction The direction from position.
 * @param {Interval} [result] A Interval to store the nearest and farthest distances.
 * @returns {Interval} The nearest and farthest distances on the bounding box from position in direction.
 */ OrientedBoundingBox.computePlaneDistances = function(box, position, direction, result) {
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(box)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("box is required.");
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(position)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("position is required.");
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(direction)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("direction is required.");
    }
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Interval$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
    }
    let minDist = Number.POSITIVE_INFINITY;
    let maxDist = Number.NEGATIVE_INFINITY;
    const center = box.center;
    const halfAxes = box.halfAxes;
    const u = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 0, scratchCartesianU);
    const v = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 1, scratchCartesianV);
    const w = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 2, scratchCartesianW);
    // project first corner
    const corner = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(u, v, scratchCorner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, center, corner);
    const toCenter = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, scratchToCenter);
    let mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project second corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project third corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project fourth corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project fifth corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project sixth corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project seventh corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    // project eighth corner
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(center, u, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, v, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, w, corner);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(corner, position, toCenter);
    mag = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].dot(direction, toCenter);
    minDist = Math.min(mag, minDist);
    maxDist = Math.max(mag, maxDist);
    result.start = minDist;
    result.stop = maxDist;
    return result;
};
const scratchXAxis = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchYAxis = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
const scratchZAxis = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * Computes the eight corners of an oriented bounding box. The corners are ordered by (-X, -Y, -Z), (-X, -Y, +Z), (-X, +Y, -Z), (-X, +Y, +Z), (+X, -Y, -Z), (+X, -Y, +Z), (+X, +Y, -Z), (+X, +Y, +Z).
 *
 * @param {OrientedBoundingBox} box The oriented bounding box.
 * @param {Cartesian3[]} [result] An array of eight {@link Cartesian3} instances onto which to store the corners.
 * @returns {Cartesian3[]} The modified result parameter or a new array if none was provided.
 */ OrientedBoundingBox.computeCorners = function(box, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("box", box);
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = [
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"](),
            new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]()
        ];
    }
    const center = box.center;
    const halfAxes = box.halfAxes;
    const xAxis = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 0, scratchXAxis);
    const yAxis = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 1, scratchYAxis);
    const zAxis = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].getColumn(halfAxes, 2, scratchZAxis);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[0]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[0], xAxis, result[0]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[0], yAxis, result[0]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[0], zAxis, result[0]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[1]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[1], xAxis, result[1]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[1], yAxis, result[1]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[1], zAxis, result[1]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[2]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[2], xAxis, result[2]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[2], yAxis, result[2]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[2], zAxis, result[2]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[3]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[3], xAxis, result[3]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[3], yAxis, result[3]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[3], zAxis, result[3]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[4]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[4], xAxis, result[4]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[4], yAxis, result[4]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[4], zAxis, result[4]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[5]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[5], xAxis, result[5]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[5], yAxis, result[5]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[5], zAxis, result[5]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[6]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[6], xAxis, result[6]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[6], yAxis, result[6]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].subtract(result[6], zAxis, result[6]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].clone(center, result[7]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[7], xAxis, result[7]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[7], yAxis, result[7]);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].add(result[7], zAxis, result[7]);
    return result;
};
const scratchRotationScale = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * Computes a transformation matrix from an oriented bounding box.
 *
 * @param {OrientedBoundingBox} box The oriented bounding box.
 * @param {Matrix4} result The object onto which to store the result.
 * @returns {Matrix4} The modified result parameter or a new {@link Matrix4} instance if none was provided.
 */ OrientedBoundingBox.computeTransformation = function(box, result) {
    //>>includeStart('debug', pragmas.debug);
    __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Check$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].typeOf.object("box", box);
    //>>includeEnd('debug');
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(result)) {
        result = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
    }
    const translation = box.center;
    const rotationScale = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].multiplyByUniformScale(box.halfAxes, 2.0, scratchRotationScale);
    return __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix4$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromRotationTranslation(rotationScale, translation, result);
};
const scratchBoundingSphere = new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]();
/**
 * Determines whether or not a bounding box is hidden from view by the occluder.
 *
 * @param {OrientedBoundingBox} box The bounding box surrounding the occludee object.
 * @param {Occluder} occluder The occluder.
 * @returns {boolean} <code>true</code> if the box is not visible; otherwise <code>false</code>.
 */ OrientedBoundingBox.isOccluded = function(box, occluder) {
    //>>includeStart('debug', pragmas.debug);
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(box)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("box is required.");
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(occluder)) {
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$DeveloperError$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"]("occluder is required.");
    }
    //>>includeEnd('debug');
    const sphere = __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$BoundingSphere$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].fromOrientedBoundingBox(box, scratchBoundingSphere);
    return !occluder.isBoundingSphereVisible(sphere);
};
/**
 * Determines which side of a plane the oriented bounding box is located.
 *
 * @param {Plane} plane The plane to test against.
 * @returns {Intersect} {@link Intersect.INSIDE} if the entire box is on the side of the plane
 *                      the normal is pointing, {@link Intersect.OUTSIDE} if the entire box is
 *                      on the opposite side, and {@link Intersect.INTERSECTING} if the box
 *                      intersects the plane.
 */ OrientedBoundingBox.prototype.intersectPlane = function(plane) {
    return OrientedBoundingBox.intersectPlane(this, plane);
};
/**
 * Computes the estimated distance squared from the closest point on a bounding box to a point.
 *
 * @param {Cartesian3} cartesian The point
 * @returns {number} The estimated distance squared from the bounding sphere to the point.
 *
 * @example
 * // Sort bounding boxes from back to front
 * boxes.sort(function(a, b) {
 *     return b.distanceSquaredTo(camera.positionWC) - a.distanceSquaredTo(camera.positionWC);
 * });
 */ OrientedBoundingBox.prototype.distanceSquaredTo = function(cartesian) {
    return OrientedBoundingBox.distanceSquaredTo(this, cartesian);
};
/**
 * The distances calculated by the vector from the center of the bounding box to position projected onto direction.
 * <br>
 * If you imagine the infinite number of planes with normal direction, this computes the smallest distance to the
 * closest and farthest planes from position that intersect the bounding box.
 *
 * @param {Cartesian3} position The position to calculate the distance from.
 * @param {Cartesian3} direction The direction from position.
 * @param {Interval} [result] A Interval to store the nearest and farthest distances.
 * @returns {Interval} The nearest and farthest distances on the bounding box from position in direction.
 */ OrientedBoundingBox.prototype.computePlaneDistances = function(position, direction, result) {
    return OrientedBoundingBox.computePlaneDistances(this, position, direction, result);
};
/**
 * Computes the eight corners of an oriented bounding box. The corners are ordered by (-X, -Y, -Z), (-X, -Y, +Z), (-X, +Y, -Z), (-X, +Y, +Z), (+X, -Y, -Z), (+X, -Y, +Z), (+X, +Y, -Z), (+X, +Y, +Z).
 *
 * @param {Cartesian3[]} [result] An array of eight {@link Cartesian3} instances onto which to store the corners.
 * @returns {Cartesian3[]} The modified result parameter or a new array if none was provided.
 */ OrientedBoundingBox.prototype.computeCorners = function(result) {
    return OrientedBoundingBox.computeCorners(this, result);
};
/**
 * Computes a transformation matrix from an oriented bounding box.
 *
 * @param {Matrix4} result The object onto which to store the result.
 * @returns {Matrix4} The modified result parameter or a new {@link Matrix4} instance if none was provided.
 */ OrientedBoundingBox.prototype.computeTransformation = function(result) {
    return OrientedBoundingBox.computeTransformation(this, result);
};
/**
 * Determines whether or not a bounding box is hidden from view by the occluder.
 *
 * @param {Occluder} occluder The occluder.
 * @returns {boolean} <code>true</code> if the sphere is not visible; otherwise <code>false</code>.
 */ OrientedBoundingBox.prototype.isOccluded = function(occluder) {
    return OrientedBoundingBox.isOccluded(this, occluder);
};
/**
 * Compares the provided OrientedBoundingBox componentwise and returns
 * <code>true</code> if they are equal, <code>false</code> otherwise.
 *
 * @param {OrientedBoundingBox} [left] The first OrientedBoundingBox.
 * @param {OrientedBoundingBox} [right] The second OrientedBoundingBox.
 * @returns {boolean} <code>true</code> if left and right are equal, <code>false</code> otherwise.
 */ OrientedBoundingBox.equals = function(left, right) {
    return left === right || (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(left) && (0, __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$defined$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"])(right) && __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Cartesian3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equals(left.center, right.center) && __TURBOPACK__imported__module__$5b$project$5d2f$Desktop$2f$Projects$2f$oxygen_deficit$2f$AI$2d$Based$2d$Urban$2d$Oxygen$2d$Deficit$2d$Prediction$2d$Smart$2d$Plantation$2d$System$2f$node_modules$2f40$cesium$2f$engine$2f$Source$2f$Core$2f$Matrix3$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].equals(left.halfAxes, right.halfAxes);
};
/**
 * Duplicates this OrientedBoundingBox instance.
 *
 * @param {OrientedBoundingBox} [result] The object onto which to store the result.
 * @returns {OrientedBoundingBox} The modified result parameter or a new OrientedBoundingBox instance if one was not provided.
 */ OrientedBoundingBox.prototype.clone = function(result) {
    return OrientedBoundingBox.clone(this, result);
};
/**
 * Compares this OrientedBoundingBox against the provided OrientedBoundingBox componentwise and returns
 * <code>true</code> if they are equal, <code>false</code> otherwise.
 *
 * @param {OrientedBoundingBox} [right] The right hand side OrientedBoundingBox.
 * @returns {boolean} <code>true</code> if they are equal, <code>false</code> otherwise.
 */ OrientedBoundingBox.prototype.equals = function(right) {
    return OrientedBoundingBox.equals(this, right);
};
const __TURBOPACK__default__export__ = OrientedBoundingBox;
}),
]);

//# sourceMappingURL=0f661_%40cesium_engine_Source_Core_OrientedBoundingBox_77111a6a.js.map