// Generated from web/apps/web/src/app/(apps)/lists/editor/phoneSession.ts by web/scripts/build-list-engine.mjs.
// Do not edit: change the source, then build it again.

var __B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
if (typeof btoa === 'undefined') globalThis.btoa = function (s) {
    var out = [];
    for (var i = 0; i < s.length; i += 3) {
        var n = (s.charCodeAt(i) << 16) | ((s.charCodeAt(i + 1) || 0) << 8) | (s.charCodeAt(i + 2) || 0);
        out.push(__B64[n >> 18] + __B64[(n >> 12) & 63] + (i + 1 < s.length ? __B64[(n >> 6) & 63] : '=') + (i + 2 < s.length ? __B64[n & 63] : '='));
    }
    return out.join('');
};
if (typeof atob === 'undefined') globalThis.atob = function (s) {
    var out = [], bits = 0, n = 0;
    for (var i = 0; i < s.length; i++) {
        var v = __B64.indexOf(s.charAt(i));
        if (v < 0) continue;
        n = ((n << 6) | v) & 0xffffff; bits += 6;
        if (bits >= 8) { bits -= 8; out.push(String.fromCharCode((n >> bits) & 255)); }
    }
    return out.join('');
};
if (typeof crypto === 'undefined') globalThis.crypto = {
    getRandomValues: function (array) {
        var s = atob(NeutrinoHost.random(array.byteLength)), bytes = new Uint8Array(array.buffer, array.byteOffset, array.byteLength);
        for (var i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
        return array;
    },
    randomUUID: function () {
        var b = crypto.getRandomValues(new Uint8Array(16)), hex = '';
        b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
        for (var i = 0; i < 16; i++) hex += (b[i] + 256).toString(16).slice(1) + (i === 3 || i === 5 || i === 7 || i === 9 ? '-' : '');
        return hex;
    },
};
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
var NeutrinoLists = (function () {
    var _l;
    var __defProp = Object.defineProperty;
    var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
    var __getOwnPropNames = Object.getOwnPropertyNames;
    var __hasOwnProp = Object.prototype.hasOwnProperty;
    var __defNormalProp = function (obj, key, value) { return key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value: value }) : obj[key] = value; };
    var __export = function (target, all2) {
        for (var name in all2)
            __defProp(target, name, { get: all2[name], enumerable: true });
    };
    var __copyProps = function (to, from2, except, desc) {
        var e_1, _l;
        if (from2 && typeof from2 === "object" || typeof from2 === "function") {
            var _loop_1 = function (key) {
                if (!__hasOwnProp.call(to, key) && key !== except)
                    __defProp(to, key, { get: function () { return from2[key]; }, enumerable: !(desc = __getOwnPropDesc(from2, key)) || desc.enumerable });
            };
            try {
                for (var _m = __values(__getOwnPropNames(from2)), _p = _m.next(); !_p.done; _p = _m.next()) {
                    var key = _p.value;
                    _loop_1(key);
                }
            }
            catch (e_1_1) { e_1 = { error: e_1_1 }; }
            finally {
                try {
                    if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                }
                finally { if (e_1) throw e_1.error; }
            }
        }
        return to;
    };
    var __toCommonJS = function (mod) { return __copyProps(__defProp({}, "__esModule", { value: true }), mod); };
    var __publicField = function (obj, key, value) { return __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value); };
    var phoneEngine_exports = {};
    __export(phoneEngine_exports, {
        event: function () { return event; },
        rest: function () { return rest; },
        start: function () { return start; }
    });
    var create = function () { return new Map(); };
    var copy = function (m) {
        var r = create();
        m.forEach(function (v, k) {
            r.set(k, v);
        });
        return r;
    };
    var setIfUndefined = function (map2, key, createT) {
        var set = map2.get(key);
        if (set === void 0) {
            map2.set(key, set = createT());
        }
        return set;
    };
    var map = function (m, f) {
        var e_2, _l;
        var res = [];
        try {
            for (var m_1 = __values(m), m_1_1 = m_1.next(); !m_1_1.done; m_1_1 = m_1.next()) {
                var _m = __read(m_1_1.value, 2), key = _m[0], value = _m[1];
                res.push(f(value, key));
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (m_1_1 && !m_1_1.done && (_l = m_1.return)) _l.call(m_1);
            }
            finally { if (e_2) throw e_2.error; }
        }
        return res;
    };
    var any = function (m, f) {
        var e_3, _l;
        try {
            for (var m_2 = __values(m), m_2_1 = m_2.next(); !m_2_1.done; m_2_1 = m_2.next()) {
                var _m = __read(m_2_1.value, 2), key = _m[0], value = _m[1];
                if (f(value, key)) {
                    return true;
                }
            }
        }
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (m_2_1 && !m_2_1.done && (_l = m_2.return)) _l.call(m_2);
            }
            finally { if (e_3) throw e_3.error; }
        }
        return false;
    };
    var create2 = function () { return new Set(); };
    var last = function (arr) { return arr[arr.length - 1]; };
    var appendTo = function (dest, src) {
        for (var i = 0; i < src.length; i++) {
            dest.push(src[i]);
        }
    };
    var from = Array.from;
    var every = function (arr, f) {
        for (var i = 0; i < arr.length; i++) {
            if (!f(arr[i], i, arr)) {
                return false;
            }
        }
        return true;
    };
    var some = function (arr, f) {
        for (var i = 0; i < arr.length; i++) {
            if (f(arr[i], i, arr)) {
                return true;
            }
        }
        return false;
    };
    var unfold = function (len, f) {
        var array = new Array(len);
        for (var i = 0; i < len; i++) {
            array[i] = f(i, array);
        }
        return array;
    };
    var isArray = Array.isArray;
    var ObservableV2 = (function () {
        function ObservableV2() {
            this._observers = create();
        }
        ObservableV2.prototype.on = function (name, f) {
            setIfUndefined(this._observers, name, create2).add(f);
            return f;
        };
        ObservableV2.prototype.once = function (name, f) {
            var _this = this;
            var _f = function () {
                var args2 = [];
                for (var _l = 0; _l < arguments.length; _l++) {
                    args2[_l] = arguments[_l];
                }
                _this.off(name, _f);
                f.apply(void 0, __spreadArray([], __read(args2), false));
            };
            this.on(name, _f);
        };
        ObservableV2.prototype.off = function (name, f) {
            var observers = this._observers.get(name);
            if (observers !== void 0) {
                observers.delete(f);
                if (observers.size === 0) {
                    this._observers.delete(name);
                }
            }
        };
        ObservableV2.prototype.emit = function (name, args2) {
            return from((this._observers.get(name) || create()).values()).forEach(function (f) { return f.apply(void 0, __spreadArray([], __read(args2), false)); });
        };
        ObservableV2.prototype.destroy = function () {
            this._observers = create();
        };
        return ObservableV2;
    }());
    var floor = Math.floor;
    var abs = Math.abs;
    var min = function (a, b) { return a < b ? a : b; };
    var max = function (a, b) { return a > b ? a : b; };
    var isNaN = Number.isNaN;
    var isNegativeZero = function (n) { return n !== 0 ? n < 0 : 1 / n < 0; };
    var BIT1 = 1;
    var BIT2 = 2;
    var BIT3 = 4;
    var BIT4 = 8;
    var BIT6 = 32;
    var BIT7 = 64;
    var BIT8 = 128;
    var BIT18 = 1 << 17;
    var BIT19 = 1 << 18;
    var BIT20 = 1 << 19;
    var BIT21 = 1 << 20;
    var BIT22 = 1 << 21;
    var BIT23 = 1 << 22;
    var BIT24 = 1 << 23;
    var BIT25 = 1 << 24;
    var BIT26 = 1 << 25;
    var BIT27 = 1 << 26;
    var BIT28 = 1 << 27;
    var BIT29 = 1 << 28;
    var BIT30 = 1 << 29;
    var BIT31 = 1 << 30;
    var BIT32 = 1 << 31;
    var BITS5 = 31;
    var BITS6 = 63;
    var BITS7 = 127;
    var BITS17 = BIT18 - 1;
    var BITS18 = BIT19 - 1;
    var BITS19 = BIT20 - 1;
    var BITS20 = BIT21 - 1;
    var BITS21 = BIT22 - 1;
    var BITS22 = BIT23 - 1;
    var BITS23 = BIT24 - 1;
    var BITS24 = BIT25 - 1;
    var BITS25 = BIT26 - 1;
    var BITS26 = BIT27 - 1;
    var BITS27 = BIT28 - 1;
    var BITS28 = BIT29 - 1;
    var BITS29 = BIT30 - 1;
    var BITS30 = BIT31 - 1;
    var BITS31 = 2147483647;
    var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
    var MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;
    var LOWEST_INT32 = 1 << 31;
    var isInteger = Number.isInteger || (function (num) { return typeof num === "number" && isFinite(num) && floor(num) === num; });
    var isNaN2 = Number.isNaN;
    var parseInt = Number.parseInt;
    var fromCharCode = String.fromCharCode;
    var fromCodePoint = String.fromCodePoint;
    var MAX_UTF16_CHARACTER = fromCharCode(65535);
    var toLowerCase = function (s) { return s.toLowerCase(); };
    var trimLeftRegex = /^\s*/g;
    var trimLeft = function (s) { return s.replace(trimLeftRegex, ""); };
    var fromCamelCaseRegex = /([A-Z])/g;
    var fromCamelCase = function (s, separator) { return trimLeft(s.replace(fromCamelCaseRegex, function (match2) { return "".concat(separator).concat(toLowerCase(match2)); })); };
    var _encodeUtf8Polyfill = function (str2) {
        var encodedString = unescape(encodeURIComponent(str2));
        var len = encodedString.length;
        var buf = new Uint8Array(len);
        for (var i = 0; i < len; i++) {
            buf[i] =
                encodedString.codePointAt(i);
        }
        return buf;
    };
    var utf8TextEncoder = (typeof TextEncoder !== "undefined" ? new TextEncoder() : null);
    var _encodeUtf8Native = function (str2) { return utf8TextEncoder.encode(str2); };
    var encodeUtf8 = utf8TextEncoder ? _encodeUtf8Native : _encodeUtf8Polyfill;
    var utf8TextDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
    if (utf8TextDecoder && utf8TextDecoder.decode(new Uint8Array()).length === 1) {
        utf8TextDecoder = null;
    }
    var repeat = function (source, n) { return unfold(n, function () { return source; }).join(""); };
    var Encoder = (function () {
        function Encoder() {
            this.cpos = 0;
            this.cbuf = new Uint8Array(100);
            this.bufs = [];
        }
        return Encoder;
    }());
    var createEncoder = function () { return new Encoder(); };
    var length = function (encoder) {
        var len = encoder.cpos;
        for (var i = 0; i < encoder.bufs.length; i++) {
            len += encoder.bufs[i].length;
        }
        return len;
    };
    var toUint8Array = function (encoder) {
        var uint8arr = new Uint8Array(length(encoder));
        var curPos = 0;
        for (var i = 0; i < encoder.bufs.length; i++) {
            var d = encoder.bufs[i];
            uint8arr.set(d, curPos);
            curPos += d.length;
        }
        uint8arr.set(new Uint8Array(encoder.cbuf.buffer, 0, encoder.cpos), curPos);
        return uint8arr;
    };
    var verifyLen = function (encoder, len) {
        var bufferLen = encoder.cbuf.length;
        if (bufferLen - encoder.cpos < len) {
            encoder.bufs.push(new Uint8Array(encoder.cbuf.buffer, 0, encoder.cpos));
            encoder.cbuf = new Uint8Array(max(bufferLen, len) * 2);
            encoder.cpos = 0;
        }
    };
    var write = function (encoder, num) {
        var bufferLen = encoder.cbuf.length;
        if (encoder.cpos === bufferLen) {
            encoder.bufs.push(encoder.cbuf);
            encoder.cbuf = new Uint8Array(bufferLen * 2);
            encoder.cpos = 0;
        }
        encoder.cbuf[encoder.cpos++] = num;
    };
    var writeUint8 = write;
    var writeVarUint = function (encoder, num) {
        while (num > BITS7) {
            write(encoder, BIT8 | BITS7 & num);
            num = floor(num / 128);
        }
        write(encoder, BITS7 & num);
    };
    var writeVarInt = function (encoder, num) {
        var isNegative = isNegativeZero(num);
        if (isNegative) {
            num = -num;
        }
        write(encoder, (num > BITS6 ? BIT8 : 0) | (isNegative ? BIT7 : 0) | BITS6 & num);
        num = floor(num / 64);
        while (num > 0) {
            write(encoder, (num > BITS7 ? BIT8 : 0) | BITS7 & num);
            num = floor(num / 128);
        }
    };
    var _strBuffer = new Uint8Array(3e4);
    var _maxStrBSize = _strBuffer.length / 3;
    var _writeVarStringNative = function (encoder, str2) {
        if (str2.length < _maxStrBSize) {
            var written = utf8TextEncoder.encodeInto(str2, _strBuffer).written || 0;
            writeVarUint(encoder, written);
            for (var i = 0; i < written; i++) {
                write(encoder, _strBuffer[i]);
            }
        }
        else {
            writeVarUint8Array(encoder, encodeUtf8(str2));
        }
    };
    var _writeVarStringPolyfill = function (encoder, str2) {
        var encodedString = unescape(encodeURIComponent(str2));
        var len = encodedString.length;
        writeVarUint(encoder, len);
        for (var i = 0; i < len; i++) {
            write(encoder, encodedString.codePointAt(i));
        }
    };
    var writeVarString = utf8TextEncoder &&
        utf8TextEncoder.encodeInto ? _writeVarStringNative : _writeVarStringPolyfill;
    var writeUint8Array = function (encoder, uint8Array) {
        var bufferLen = encoder.cbuf.length;
        var cpos = encoder.cpos;
        var leftCopyLen = min(bufferLen - cpos, uint8Array.length);
        var rightCopyLen = uint8Array.length - leftCopyLen;
        encoder.cbuf.set(uint8Array.subarray(0, leftCopyLen), cpos);
        encoder.cpos += leftCopyLen;
        if (rightCopyLen > 0) {
            encoder.bufs.push(encoder.cbuf);
            encoder.cbuf = new Uint8Array(max(bufferLen * 2, rightCopyLen));
            encoder.cbuf.set(uint8Array.subarray(leftCopyLen));
            encoder.cpos = rightCopyLen;
        }
    };
    var writeVarUint8Array = function (encoder, uint8Array) {
        writeVarUint(encoder, uint8Array.byteLength);
        writeUint8Array(encoder, uint8Array);
    };
    var writeOnDataView = function (encoder, len) {
        verifyLen(encoder, len);
        var dview = new DataView(encoder.cbuf.buffer, encoder.cpos, len);
        encoder.cpos += len;
        return dview;
    };
    var writeFloat32 = function (encoder, num) { return writeOnDataView(encoder, 4).setFloat32(0, num, false); };
    var writeFloat64 = function (encoder, num) { return writeOnDataView(encoder, 8).setFloat64(0, num, false); };
    var writeBigInt64 = function (encoder, num) { return (writeOnDataView(encoder, 8).setBigInt64(0, num, false)); };
    var floatTestBed = new DataView(new ArrayBuffer(4));
    var isFloat32 = function (num) {
        floatTestBed.setFloat32(0, num);
        return floatTestBed.getFloat32(0) === num;
    };
    var writeAny = function (encoder, data) {
        switch (typeof data) {
            case "string":
                write(encoder, 119);
                writeVarString(encoder, data);
                break;
            case "number":
                if (isInteger(data) && abs(data) <= BITS31) {
                    write(encoder, 125);
                    writeVarInt(encoder, data);
                }
                else if (isFloat32(data)) {
                    write(encoder, 124);
                    writeFloat32(encoder, data);
                }
                else {
                    write(encoder, 123);
                    writeFloat64(encoder, data);
                }
                break;
            case "bigint":
                write(encoder, 122);
                writeBigInt64(encoder, data);
                break;
            case "object":
                if (data === null) {
                    write(encoder, 126);
                }
                else if (isArray(data)) {
                    write(encoder, 117);
                    writeVarUint(encoder, data.length);
                    for (var i = 0; i < data.length; i++) {
                        writeAny(encoder, data[i]);
                    }
                }
                else if (data instanceof Uint8Array) {
                    write(encoder, 116);
                    writeVarUint8Array(encoder, data);
                }
                else {
                    write(encoder, 118);
                    var keys2 = Object.keys(data);
                    writeVarUint(encoder, keys2.length);
                    for (var i = 0; i < keys2.length; i++) {
                        var key = keys2[i];
                        writeVarString(encoder, key);
                        writeAny(encoder, data[key]);
                    }
                }
                break;
            case "boolean":
                write(encoder, data ? 120 : 121);
                break;
            default:
                write(encoder, 127);
        }
    };
    var RleEncoder = (function (_super) {
        __extends(RleEncoder, _super);
        function RleEncoder(writer) {
            var _this = _super.call(this) || this;
            _this.w = writer;
            _this.s = null;
            _this.count = 0;
            return _this;
        }
        RleEncoder.prototype.write = function (v) {
            if (this.s === v) {
                this.count++;
            }
            else {
                if (this.count > 0) {
                    writeVarUint(this, this.count - 1);
                }
                this.count = 1;
                this.w(this, v);
                this.s = v;
            }
        };
        return RleEncoder;
    }(Encoder));
    var flushUintOptRleEncoder = function (encoder) {
        if (encoder.count > 0) {
            writeVarInt(encoder.encoder, encoder.count === 1 ? encoder.s : -encoder.s);
            if (encoder.count > 1) {
                writeVarUint(encoder.encoder, encoder.count - 2);
            }
        }
    };
    var UintOptRleEncoder = (function () {
        function UintOptRleEncoder() {
            this.encoder = new Encoder();
            this.s = 0;
            this.count = 0;
        }
        UintOptRleEncoder.prototype.write = function (v) {
            if (this.s === v) {
                this.count++;
            }
            else {
                flushUintOptRleEncoder(this);
                this.count = 1;
                this.s = v;
            }
        };
        UintOptRleEncoder.prototype.toUint8Array = function () {
            flushUintOptRleEncoder(this);
            return toUint8Array(this.encoder);
        };
        return UintOptRleEncoder;
    }());
    var flushIntDiffOptRleEncoder = function (encoder) {
        if (encoder.count > 0) {
            var encodedDiff = encoder.diff * 2 + (encoder.count === 1 ? 0 : 1);
            writeVarInt(encoder.encoder, encodedDiff);
            if (encoder.count > 1) {
                writeVarUint(encoder.encoder, encoder.count - 2);
            }
        }
    };
    var IntDiffOptRleEncoder = (function () {
        function IntDiffOptRleEncoder() {
            this.encoder = new Encoder();
            this.s = 0;
            this.count = 0;
            this.diff = 0;
        }
        IntDiffOptRleEncoder.prototype.write = function (v) {
            if (this.diff === v - this.s) {
                this.s = v;
                this.count++;
            }
            else {
                flushIntDiffOptRleEncoder(this);
                this.count = 1;
                this.diff = v - this.s;
                this.s = v;
            }
        };
        IntDiffOptRleEncoder.prototype.toUint8Array = function () {
            flushIntDiffOptRleEncoder(this);
            return toUint8Array(this.encoder);
        };
        return IntDiffOptRleEncoder;
    }());
    var StringEncoder = (function () {
        function StringEncoder() {
            this.sarr = [];
            this.s = "";
            this.lensE = new UintOptRleEncoder();
        }
        StringEncoder.prototype.write = function (string) {
            this.s += string;
            if (this.s.length > 19) {
                this.sarr.push(this.s);
                this.s = "";
            }
            this.lensE.write(string.length);
        };
        StringEncoder.prototype.toUint8Array = function () {
            var encoder = new Encoder();
            this.sarr.push(this.s);
            this.s = "";
            writeVarString(encoder, this.sarr.join(""));
            writeUint8Array(encoder, this.lensE.toUint8Array());
            return toUint8Array(encoder);
        };
        return StringEncoder;
    }());
    var create3 = function (s) { return new Error(s); };
    var methodUnimplemented = function () {
        throw create3("Method unimplemented");
    };
    var unexpectedCase = function () {
        throw create3("Unexpected case");
    };
    var errorUnexpectedEndOfArray = create3("Unexpected end of array");
    var errorIntegerOutOfRange = create3("Integer out of Range");
    var Decoder = (function () {
        function Decoder(uint8Array) {
            this.arr = uint8Array;
            this.pos = 0;
        }
        return Decoder;
    }());
    var createDecoder = function (uint8Array) { return new Decoder(uint8Array); };
    var hasContent = function (decoder) { return decoder.pos !== decoder.arr.length; };
    var readUint8Array = function (decoder, len) {
        var view = new Uint8Array(decoder.arr.buffer, decoder.pos + decoder.arr.byteOffset, len);
        decoder.pos += len;
        return view;
    };
    var readVarUint8Array = function (decoder) { return readUint8Array(decoder, readVarUint(decoder)); };
    var readUint8 = function (decoder) { return decoder.arr[decoder.pos++]; };
    var readVarUint = function (decoder) {
        var num = 0;
        var mult = 1;
        var len = decoder.arr.length;
        while (decoder.pos < len) {
            var r = decoder.arr[decoder.pos++];
            num = num + (r & BITS7) * mult;
            mult *= 128;
            if (r < BIT8) {
                return num;
            }
            if (num > MAX_SAFE_INTEGER) {
                throw errorIntegerOutOfRange;
            }
        }
        throw errorUnexpectedEndOfArray;
    };
    var readVarInt = function (decoder) {
        var r = decoder.arr[decoder.pos++];
        var num = r & BITS6;
        var mult = 64;
        var sign = (r & BIT7) > 0 ? -1 : 1;
        if ((r & BIT8) === 0) {
            return sign * num;
        }
        var len = decoder.arr.length;
        while (decoder.pos < len) {
            r = decoder.arr[decoder.pos++];
            num = num + (r & BITS7) * mult;
            mult *= 128;
            if (r < BIT8) {
                return sign * num;
            }
            if (num > MAX_SAFE_INTEGER) {
                throw errorIntegerOutOfRange;
            }
        }
        throw errorUnexpectedEndOfArray;
    };
    var _readVarStringPolyfill = function (decoder) {
        var remainingLen = readVarUint(decoder);
        if (remainingLen === 0) {
            return "";
        }
        else {
            var encodedString = String.fromCodePoint(readUint8(decoder));
            if (--remainingLen < 100) {
                while (remainingLen--) {
                    encodedString += String.fromCodePoint(readUint8(decoder));
                }
            }
            else {
                while (remainingLen > 0) {
                    var nextLen = remainingLen < 1e4 ? remainingLen : 1e4;
                    var bytes2 = decoder.arr.subarray(decoder.pos, decoder.pos + nextLen);
                    decoder.pos += nextLen;
                    encodedString += String.fromCodePoint.apply(null, bytes2);
                    remainingLen -= nextLen;
                }
            }
            return decodeURIComponent(escape(encodedString));
        }
    };
    var _readVarStringNative = function (decoder) { return (utf8TextDecoder.decode(readVarUint8Array(decoder))); };
    var readVarString = utf8TextDecoder ? _readVarStringNative : _readVarStringPolyfill;
    var readFromDataView = function (decoder, len) {
        var dv = new DataView(decoder.arr.buffer, decoder.arr.byteOffset + decoder.pos, len);
        decoder.pos += len;
        return dv;
    };
    var readFloat32 = function (decoder) { return readFromDataView(decoder, 4).getFloat32(0, false); };
    var readFloat64 = function (decoder) { return readFromDataView(decoder, 8).getFloat64(0, false); };
    var readBigInt64 = function (decoder) { return (readFromDataView(decoder, 8).getBigInt64(0, false)); };
    var readAnyLookupTable = [
        function (decoder) { return void 0; },
        function (decoder) { return null; },
        readVarInt,
        readFloat32,
        readFloat64,
        readBigInt64,
        function (decoder) { return false; },
        function (decoder) { return true; },
        readVarString,
        function (decoder) {
            var len = readVarUint(decoder);
            var obj = {};
            for (var i = 0; i < len; i++) {
                var key = readVarString(decoder);
                obj[key] = readAny(decoder);
            }
            return obj;
        },
        function (decoder) {
            var len = readVarUint(decoder);
            var arr = [];
            for (var i = 0; i < len; i++) {
                arr.push(readAny(decoder));
            }
            return arr;
        },
        readVarUint8Array
    ];
    var readAny = function (decoder) { return readAnyLookupTable[127 - readUint8(decoder)](decoder); };
    var RleDecoder = (function (_super) {
        __extends(RleDecoder, _super);
        function RleDecoder(uint8Array, reader) {
            var _this = _super.call(this, uint8Array) || this;
            _this.reader = reader;
            _this.s = null;
            _this.count = 0;
            return _this;
        }
        RleDecoder.prototype.read = function () {
            if (this.count === 0) {
                this.s = this.reader(this);
                if (hasContent(this)) {
                    this.count = readVarUint(this) + 1;
                }
                else {
                    this.count = -1;
                }
            }
            this.count--;
            return (this.s);
        };
        return RleDecoder;
    }(Decoder));
    var UintOptRleDecoder = (function (_super) {
        __extends(UintOptRleDecoder, _super);
        function UintOptRleDecoder(uint8Array) {
            var _this = _super.call(this, uint8Array) || this;
            _this.s = 0;
            _this.count = 0;
            return _this;
        }
        UintOptRleDecoder.prototype.read = function () {
            if (this.count === 0) {
                this.s = readVarInt(this);
                var isNegative = isNegativeZero(this.s);
                this.count = 1;
                if (isNegative) {
                    this.s = -this.s;
                    this.count = readVarUint(this) + 2;
                }
            }
            this.count--;
            return (this.s);
        };
        return UintOptRleDecoder;
    }(Decoder));
    var IntDiffOptRleDecoder = (function (_super) {
        __extends(IntDiffOptRleDecoder, _super);
        function IntDiffOptRleDecoder(uint8Array) {
            var _this = _super.call(this, uint8Array) || this;
            _this.s = 0;
            _this.count = 0;
            _this.diff = 0;
            return _this;
        }
        IntDiffOptRleDecoder.prototype.read = function () {
            if (this.count === 0) {
                var diff = readVarInt(this);
                var hasCount = diff & 1;
                this.diff = floor(diff / 2);
                this.count = 1;
                if (hasCount) {
                    this.count = readVarUint(this) + 2;
                }
            }
            this.s += this.diff;
            this.count--;
            return this.s;
        };
        return IntDiffOptRleDecoder;
    }(Decoder));
    var StringDecoder = (function () {
        function StringDecoder(uint8Array) {
            this.decoder = new UintOptRleDecoder(uint8Array);
            this.str = readVarString(this.decoder);
            this.spos = 0;
        }
        StringDecoder.prototype.read = function () {
            var end = this.spos + this.decoder.read();
            var res = this.str.slice(this.spos, end);
            this.spos = end;
            return res;
        };
        return StringDecoder;
    }());
    var subtle = crypto.subtle;
    var getRandomValues = crypto.getRandomValues.bind(crypto);
    var uint32 = function () { return getRandomValues(new Uint32Array(1))[0]; };
    var uuidv4Template = "10000000-1000-4000-8000" + -1e11;
    var uuidv4 = function () { return uuidv4Template.replace(/[018]/g, function (c) { return (c ^ uint32() & 15 >> c / 4).toString(16); }); };
    var getUnixTime = Date.now;
    var create4 = function (f) { return (new Promise(f)); };
    var all = Promise.all.bind(Promise);
    var undefinedToNull = function (v) { return v === void 0 ? null : v; };
    var VarStoragePolyfill = (function () {
        function VarStoragePolyfill() {
            this.map = new Map();
        }
        VarStoragePolyfill.prototype.setItem = function (key, newValue) {
            this.map.set(key, newValue);
        };
        VarStoragePolyfill.prototype.getItem = function (key) {
            return this.map.get(key);
        };
        return VarStoragePolyfill;
    }());
    var _localStorage = new VarStoragePolyfill();
    var usePolyfill = true;
    try {
        if (typeof localStorage !== "undefined" && localStorage) {
            _localStorage = localStorage;
            usePolyfill = false;
        }
    }
    catch (e) {
    }
    var varStorage = _localStorage;
    var EqualityTraitSymbol = Symbol("Equality");
    var equals = function (a, b) {
        var _a;
        return a === b || !!((_a = a == null ? void 0 : a[EqualityTraitSymbol]) == null ? void 0 : _a.call(a, b)) || false;
    };
    var isObject = function (o) { return typeof o === "object"; };
    var assign = Object.assign;
    var keys = Object.keys;
    var forEach = function (obj, f) {
        for (var key in obj) {
            f(obj[key], key);
        }
    };
    var size = function (obj) { return keys(obj).length; };
    var isEmpty = function (obj) {
        for (var _k in obj) {
            return false;
        }
        return true;
    };
    var every2 = function (obj, f) {
        for (var key in obj) {
            if (!f(obj[key], key)) {
                return false;
            }
        }
        return true;
    };
    var hasProperty = function (obj, key) { return Object.prototype.hasOwnProperty.call(obj, key); };
    var equalFlat = function (a, b) { return a === b || size(a) === size(b) && every2(a, function (val, key) { return (val !== void 0 || hasProperty(b, key)) && equals(b[key], val); }); };
    var freeze = Object.freeze;
    var deepFreeze = function (o) {
        for (var key in o) {
            var c = o[key];
            if (typeof c === "object" || typeof c === "function") {
                deepFreeze(o[key]);
            }
        }
        return freeze(o);
    };
    var callAll = function (fs, args2, i) {
        if (i === void 0) { i = 0; }
        try {
            for (; i < fs.length; i++) {
                fs[i].apply(fs, __spreadArray([], __read(args2), false));
            }
        }
        finally {
            if (i < fs.length) {
                callAll(fs, args2, i + 1);
            }
        }
    };
    var id = function (a) { return a; };
    var equalityDeep = function (a, b) {
        var e_4, _l, e_5, _m;
        if (a === b) {
            return true;
        }
        if (a == null || b == null || a.constructor !== b.constructor && (a.constructor || Object) !== (b.constructor || Object)) {
            return false;
        }
        if (a[EqualityTraitSymbol] != null) {
            return a[EqualityTraitSymbol](b);
        }
        switch (a.constructor) {
            case ArrayBuffer:
                a = new Uint8Array(a);
                b = new Uint8Array(b);
            case Uint8Array: {
                if (a.byteLength !== b.byteLength) {
                    return false;
                }
                for (var i = 0; i < a.length; i++) {
                    if (a[i] !== b[i]) {
                        return false;
                    }
                }
                break;
            }
            case Set: {
                if (a.size !== b.size) {
                    return false;
                }
                try {
                    for (var a_1 = __values(a), a_1_1 = a_1.next(); !a_1_1.done; a_1_1 = a_1.next()) {
                        var value = a_1_1.value;
                        if (!b.has(value)) {
                            return false;
                        }
                    }
                }
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (a_1_1 && !a_1_1.done && (_l = a_1.return)) _l.call(a_1);
                    }
                    finally { if (e_4) throw e_4.error; }
                }
                break;
            }
            case Map: {
                if (a.size !== b.size) {
                    return false;
                }
                try {
                    for (var _p = __values(a.keys()), _q = _p.next(); !_q.done; _q = _p.next()) {
                        var key = _q.value;
                        if (!b.has(key) || !equalityDeep(a.get(key), b.get(key))) {
                            return false;
                        }
                    }
                }
                catch (e_5_1) { e_5 = { error: e_5_1 }; }
                finally {
                    try {
                        if (_q && !_q.done && (_m = _p.return)) _m.call(_p);
                    }
                    finally { if (e_5) throw e_5.error; }
                }
                break;
            }
            case void 0:
            case Object:
                if (size(a) !== size(b)) {
                    return false;
                }
                for (var key in a) {
                    if (!hasProperty(a, key) || !equalityDeep(a[key], b[key])) {
                        return false;
                    }
                }
                break;
            case Array:
                if (a.length !== b.length) {
                    return false;
                }
                for (var i = 0; i < a.length; i++) {
                    if (!equalityDeep(a[i], b[i])) {
                        return false;
                    }
                }
                break;
            default:
                return false;
        }
        return true;
    };
    var isOneOf = function (value, options) { return options.includes(value); };
    var isNode = typeof process !== "undefined" && process.release && /node|io\.js/.test(process.release.name) && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]";
    var isMac = typeof navigator !== "undefined" ? /Mac/.test(navigator.platform) : false;
    var params;
    var args = [];
    var computeParams = function () {
        if (params === void 0) {
            if (isNode) {
                params = create();
                var pargs = process.argv;
                var currParamName = null;
                for (var i = 0; i < pargs.length; i++) {
                    var parg = pargs[i];
                    if (parg[0] === "-") {
                        if (currParamName !== null) {
                            params.set(currParamName, "");
                        }
                        currParamName = parg;
                    }
                    else {
                        if (currParamName !== null) {
                            params.set(currParamName, parg);
                            currParamName = null;
                        }
                        else {
                            args.push(parg);
                        }
                    }
                }
                if (currParamName !== null) {
                    params.set(currParamName, "");
                }
            }
            else if (typeof location === "object") {
                params = create();
                (location.search || "?").slice(1).split("&").forEach(function (kv) {
                    if (kv.length !== 0) {
                        var _l = __read(kv.split("="), 2), key = _l[0], value = _l[1];
                        params.set("--".concat(fromCamelCase(key, "-")), value);
                        params.set("-".concat(fromCamelCase(key, "-")), value);
                    }
                });
            }
            else {
                params = create();
            }
        }
        return params;
    };
    var hasParam = function (name) { return computeParams().has(name); };
    var getVariable = function (name) { return isNode ? undefinedToNull(process.env[name.toUpperCase().replaceAll("-", "_")]) : undefinedToNull(varStorage.getItem(name)); };
    var hasConf = function (name) { return hasParam("--" + name) || getVariable(name) !== null; };
    var production = hasConf("production");
    var forceColor = isNode && isOneOf(process.env.FORCE_COLOR, ["true", "1", "2"]);
    var supportsColor = forceColor || !hasParam("--no-colors") &&
        !hasConf("no-color") && (!isNode || process.stdout.isTTY) && (!isNode || hasParam("--color") || getVariable("COLORTERM") !== null || (getVariable("TERM") || "").includes("color"));
    var createUint8ArrayFromLen = function (len) { return new Uint8Array(len); };
    var copyUint8Array = function (uint8Array) {
        var newBuf = createUint8ArrayFromLen(uint8Array.byteLength);
        newBuf.set(uint8Array);
        return newBuf;
    };
    var Pair = (function () {
        function Pair(left, right) {
            this.left = left;
            this.right = right;
        }
        return Pair;
    }());
    var create5 = function (left, right) { return new Pair(left, right); };
    var bool = function (gen) { return gen.next() >= 0.5; };
    var int53 = function (gen, min2, max2) { return floor(gen.next() * (max2 + 1 - min2) + min2); };
    var int32 = function (gen, min2, max2) { return floor(gen.next() * (max2 + 1 - min2) + min2); };
    var int31 = function (gen, min2, max2) { return int32(gen, min2, max2); };
    var letter = function (gen) { return fromCharCode(int31(gen, 97, 122)); };
    var word = function (gen, minLen, maxLen) {
        if (minLen === void 0) { minLen = 0; }
        if (maxLen === void 0) { maxLen = 20; }
        var len = int31(gen, minLen, maxLen);
        var str2 = "";
        for (var i = 0; i < len; i++) {
            str2 += letter(gen);
        }
        return str2;
    };
    var oneOf = function (gen, array) { return array[int31(gen, 0, array.length - 1)]; };
    var schemaSymbol = Symbol("0schema");
    var ValidationError = (function () {
        function ValidationError() {
            this._rerrs = [];
        }
        ValidationError.prototype.extend = function (path, expected, has, message) {
            if (message === void 0) { message = null; }
            this._rerrs.push({ path: path, expected: expected, has: has, message: message });
        };
        ValidationError.prototype.toString = function () {
            var s = [];
            for (var i = this._rerrs.length - 1; i > 0; i--) {
                var r = this._rerrs[i];
                s.push(repeat(" ", (this._rerrs.length - i) * 2) + "".concat(r.path != null ? "[".concat(r.path, "] ") : "").concat(r.has, " doesn't match ").concat(r.expected, ". ").concat(r.message));
            }
            return s.join("\n");
        };
        return ValidationError;
    }());
    var shapeExtends = function (a, b) {
        if (a === b)
            return true;
        if (a == null || b == null || a.constructor !== b.constructor)
            return false;
        if (a[EqualityTraitSymbol])
            return equals(a, b);
        if (isArray(a)) {
            return every(a, function (aitem) { return some(b, function (bitem) { return shapeExtends(aitem, bitem); }); });
        }
        else if (isObject(a)) {
            return every2(a, function (aitem, akey) { return shapeExtends(aitem, b[akey]); });
        }
        return false;
    };
    var Schema = (function () {
        function Schema() {
        }
        Schema.prototype.extends = function (other) {
            var _l;
            var _m = __read([
                this.shape,
                other.shape
            ], 2), a = _m[0], b = _m[1];
            if (this.constructor._dilutes)
                _l = __read([a, b], 2), b = _l[0], a = _l[1];
            return shapeExtends(a, b);
        };
        Schema.prototype.equals = function (other) {
            return this.constructor === other.constructor && equalityDeep(this.shape, other.shape);
        };
        Schema.prototype[schemaSymbol] = function () {
            return true;
        };
        Schema.prototype[EqualityTraitSymbol] = function (other) {
            return this.equals(other);
        };
        Schema.prototype.validate = function (o) {
            return this.check(o);
        };
        Schema.prototype.check = function (_o, _err) {
            methodUnimplemented();
        };
        Object.defineProperty(Schema.prototype, "nullable", {
            get: function () {
                return $union(this, $null);
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(Schema.prototype, "optional", {
            get: function () {
                return new $Optional(this);
            },
            enumerable: false,
            configurable: true
        });
        Schema.prototype.cast = function (o) {
            assert(o, this);
            return (o);
        };
        Schema.prototype.expect = function (o) {
            assert(o, this);
            return o;
        };
        return Schema;
    }());
    __publicField(Schema, "_dilutes", false);
    var $ConstructedBy = (function (_super) {
        __extends($ConstructedBy, _super);
        function $ConstructedBy(c, check) {
            var _this = _super.call(this) || this;
            _this.shape = c;
            _this._c = check;
            return _this;
        }
        $ConstructedBy.prototype.check = function (o, err) {
            if (err === void 0) { err = void 0; }
            var c = (o == null ? void 0 : o.constructor) === this.shape && (this._c == null || this._c(o));
            !c && (err == null ? void 0 : err.extend(null, this.shape.name, o == null ? void 0 : o.constructor.name, (o == null ? void 0 : o.constructor) !== this.shape ? "Constructor match failed" : "Check failed"));
            return c;
        };
        return $ConstructedBy;
    }(Schema));
    var $constructedBy = function (c, check) {
        if (check === void 0) { check = null; }
        return new $ConstructedBy(c, check);
    };
    var $$constructedBy = $constructedBy($ConstructedBy);
    var $Custom = (function (_super) {
        __extends($Custom, _super);
        function $Custom(check) {
            var _this = _super.call(this) || this;
            _this.shape = check;
            return _this;
        }
        $Custom.prototype.check = function (o, err) {
            var c = this.shape(o);
            !c && (err == null ? void 0 : err.extend(null, "custom prop", o == null ? void 0 : o.constructor.name, "failed to check custom prop"));
            return c;
        };
        return $Custom;
    }(Schema));
    var $custom = function (check) { return new $Custom(check); };
    var $$custom = $constructedBy($Custom);
    var $Literal = (function (_super) {
        __extends($Literal, _super);
        function $Literal(literals) {
            var _this = _super.call(this) || this;
            _this.shape = literals;
            return _this;
        }
        $Literal.prototype.check = function (o, err) {
            var c = this.shape.some(function (a) { return a === o; });
            !c && (err == null ? void 0 : err.extend(null, this.shape.join(" | "), o.toString()));
            return c;
        };
        return $Literal;
    }(Schema));
    var $literal = function () {
        var literals = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            literals[_l] = arguments[_l];
        }
        return new $Literal(literals);
    };
    var $$literal = $constructedBy($Literal);
    var _regexEscape = (RegExp.escape ||
        (function (str2) { return str2.replace(/[().|&,$^[\]]/g, function (s) { return "\\" + s; }); }));
    var _schemaStringTemplateToRegex = function (s) {
        if ($string.check(s)) {
            return [_regexEscape(s)];
        }
        if ($$literal.check(s)) {
            return (s.shape.map(function (v) { return v + ""; }));
        }
        if ($$number.check(s)) {
            return ["[+-]?\\d+.?\\d*"];
        }
        if ($$string.check(s)) {
            return [".*"];
        }
        if ($$union.check(s)) {
            return s.shape.map(_schemaStringTemplateToRegex).flat(1);
        }
        unexpectedCase();
    };
    var $StringTemplate = (function (_super) {
        __extends($StringTemplate, _super);
        function $StringTemplate(shape) {
            var _this = _super.call(this) || this;
            _this.shape = shape;
            _this._r = new RegExp("^" + shape.map(_schemaStringTemplateToRegex).map(function (opts) { return "(".concat(opts.join("|"), ")"); }).join("") + "$");
            return _this;
        }
        $StringTemplate.prototype.check = function (o, err) {
            var c = this._r.exec(o) != null;
            !c && (err == null ? void 0 : err.extend(null, this._r.toString(), o.toString(), "String doesn't match string template."));
            return c;
        };
        return $StringTemplate;
    }(Schema));
    var $$stringTemplate = $constructedBy($StringTemplate);
    var isOptionalSymbol = Symbol("optional");
    var $Optional = (function (_super) {
        __extends($Optional, _super);
        function $Optional(shape) {
            var _this = _super.call(this) || this;
            _this.shape = shape;
            return _this;
        }
        $Optional.prototype.check = function (o, err) {
            var c = o === void 0 || this.shape.check(o);
            !c && (err == null ? void 0 : err.extend(null, "undefined (optional)", "()"));
            return c;
        };
        Object.defineProperty($Optional.prototype, isOptionalSymbol, {
            get: function () {
                return true;
            },
            enumerable: false,
            configurable: true
        });
        return $Optional;
    }(Schema));
    var $$optional = $constructedBy($Optional);
    var $Never = (function (_super) {
        __extends($Never, _super);
        function $Never() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        $Never.prototype.check = function (_o, err) {
            err == null ? void 0 : err.extend(null, "never", typeof _o);
            return false;
        };
        return $Never;
    }(Schema));
    var $never = new $Never();
    var $$never = $constructedBy($Never);
    var _$Object = (function (_super) {
        __extends(_$Object, _super);
        function _$Object(shape, partial) {
            if (partial === void 0) { partial = false; }
            var _this = _super.call(this) || this;
            _this.shape = shape;
            _this._isPartial = partial;
            return _this;
        }
        Object.defineProperty(_$Object.prototype, "partial", {
            get: function () {
                return new _$Object(this.shape, true);
            },
            enumerable: false,
            configurable: true
        });
        _$Object.prototype.check = function (o, err) {
            var _this = this;
            if (o == null) {
                err == null ? void 0 : err.extend(null, "object", "null");
                return false;
            }
            return every2(this.shape, function (vv, vk) {
                var c = _this._isPartial && !hasProperty(o, vk) || vv.check(o[vk], err);
                !c && (err == null ? void 0 : err.extend(vk.toString(), vv.toString(), typeof o[vk], "Object property does not match"));
                return c;
            });
        };
        return _$Object;
    }(Schema));
    __publicField(_$Object, "_dilutes", true);
    var $Object = _$Object;
    var $object = function (def) { return (new $Object(def)); };
    var $$object = $constructedBy($Object);
    var $objectAny = $custom(function (o) { return o != null && (o.constructor === Object || o.constructor == null); });
    var $Record = (function (_super) {
        __extends($Record, _super);
        function $Record(keys2, values) {
            var _this = _super.call(this) || this;
            _this.shape = {
                keys: keys2,
                values: values
            };
            return _this;
        }
        $Record.prototype.check = function (o, err) {
            var _this = this;
            return o != null && every2(o, function (vv, vk) {
                var ck = _this.shape.keys.check(vk, err);
                !ck && (err == null ? void 0 : err.extend(vk + "", "Record", typeof o, ck ? "Key doesn't match schema" : "Value doesn't match value"));
                return ck && _this.shape.values.check(vv, err);
            });
        };
        return $Record;
    }(Schema));
    var $record = function (keys2, values) { return new $Record(keys2, values); };
    var $$record = $constructedBy($Record);
    var $Tuple = (function (_super) {
        __extends($Tuple, _super);
        function $Tuple(shape) {
            var _this = _super.call(this) || this;
            _this.shape = shape;
            return _this;
        }
        $Tuple.prototype.check = function (o, err) {
            return o != null && every2(this.shape, function (vv, vk) {
                var c = (vv.check(o[vk], err));
                !c && (err == null ? void 0 : err.extend(vk.toString(), "Tuple", typeof vv));
                return c;
            });
        };
        return $Tuple;
    }(Schema));
    var $tuple = function () {
        var def = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            def[_l] = arguments[_l];
        }
        return new $Tuple(def);
    };
    var $$tuple = $constructedBy($Tuple);
    var $Array = (function (_super) {
        __extends($Array, _super);
        function $Array(v) {
            var _this = _super.call(this) || this;
            _this.shape = v.length === 1 ? v[0] : new $Union(v);
            return _this;
        }
        $Array.prototype.check = function (o, err) {
            var _this = this;
            var c = isArray(o) && every(o, function (oi) { return _this.shape.check(oi); });
            !c && (err == null ? void 0 : err.extend(null, "Array", ""));
            return c;
        };
        return $Array;
    }(Schema));
    var $array = function () {
        var def = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            def[_l] = arguments[_l];
        }
        return new $Array(def);
    };
    var $$array = $constructedBy($Array);
    var $arrayAny = $custom(function (o) { return isArray(o); });
    var $InstanceOf = (function (_super) {
        __extends($InstanceOf, _super);
        function $InstanceOf(constructor, check) {
            var _this = _super.call(this) || this;
            _this.shape = constructor;
            _this._c = check;
            return _this;
        }
        $InstanceOf.prototype.check = function (o, err) {
            var c = o instanceof this.shape && (this._c == null || this._c(o));
            !c && (err == null ? void 0 : err.extend(null, this.shape.name, o == null ? void 0 : o.constructor.name));
            return c;
        };
        return $InstanceOf;
    }(Schema));
    var $instanceOf = function (c, check) {
        if (check === void 0) { check = null; }
        return new $InstanceOf(c, check);
    };
    var $$instanceOf = $constructedBy($InstanceOf);
    var $$schema = $instanceOf(Schema);
    var $Lambda = (function (_super) {
        __extends($Lambda, _super);
        function $Lambda(args2) {
            var _this = _super.call(this) || this;
            _this.len = args2.length - 1;
            _this.args = $tuple.apply(void 0, __spreadArray([], __read(args2.slice(-1)), false));
            _this.res = args2[_this.len];
            return _this;
        }
        $Lambda.prototype.check = function (f, err) {
            var c = f.constructor === Function && f.length <= this.len;
            !c && (err == null ? void 0 : err.extend(null, "function", typeof f));
            return c;
        };
        return $Lambda;
    }(Schema));
    var $$lambda = $constructedBy($Lambda);
    var $function = $custom(function (o) { return typeof o === "function"; });
    var $Intersection = (function (_super) {
        __extends($Intersection, _super);
        function $Intersection(v) {
            var _this = _super.call(this) || this;
            _this.shape = v;
            return _this;
        }
        $Intersection.prototype.check = function (o, err) {
            var c = every(this.shape, function (check) { return check.check(o, err); });
            !c && (err == null ? void 0 : err.extend(null, "Intersectinon", typeof o));
            return c;
        };
        return $Intersection;
    }(Schema));
    var $$intersect = $constructedBy($Intersection, function (o) { return o.shape.length > 0; });
    var $Union = (function (_super) {
        __extends($Union, _super);
        function $Union(v) {
            var _this = _super.call(this) || this;
            _this.shape = v;
            return _this;
        }
        $Union.prototype.check = function (o, err) {
            var c = some(this.shape, function (vv) { return vv.check(o, err); });
            err == null ? void 0 : err.extend(null, "Union", typeof o);
            return c;
        };
        return $Union;
    }(Schema));
    __publicField($Union, "_dilutes", true);
    var $union = function () {
        var schemas = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            schemas[_l] = arguments[_l];
        }
        return schemas.findIndex(function ($s) { return $$union.check($s); }) >= 0 ? $union.apply(void 0, __spreadArray([], __read(schemas.map(function ($s) { return $($s); }).map(function ($s) { return $$union.check($s) ? $s.shape : [$s]; }).flat(1)), false)) : schemas.length === 1 ? schemas[0] : new $Union(schemas);
    };
    var $$union = ($constructedBy($Union));
    var _t = function () { return true; };
    var $any = $custom(_t);
    var $$any = ($constructedBy($Custom, function (o) { return o.shape === _t; }));
    var $bigint = $custom(function (o) { return typeof o === "bigint"; });
    var $$bigint = ($custom(function (o) { return o === $bigint; }));
    var $symbol = $custom(function (o) { return typeof o === "symbol"; });
    var $$symbol = ($custom(function (o) { return o === $symbol; }));
    var $number = $custom(function (o) { return typeof o === "number"; });
    var $$number = ($custom(function (o) { return o === $number; }));
    var $string = $custom(function (o) { return typeof o === "string"; });
    var $$string = ($custom(function (o) { return o === $string; }));
    var $boolean = $custom(function (o) { return typeof o === "boolean"; });
    var $$boolean = ($custom(function (o) { return o === $boolean; }));
    var $undefined = $literal(void 0);
    var $$undefined = ($constructedBy($Literal, function (o) { return o.shape.length === 1 && o.shape[0] === void 0; }));
    var $void = $literal(void 0);
    var $null = $literal(null);
    var $$null = ($constructedBy($Literal, function (o) { return o.shape.length === 1 && o.shape[0] === null; }));
    var $uint8Array = $constructedBy(Uint8Array);
    var $$uint8Array = ($constructedBy($ConstructedBy, function (o) { return o.shape === Uint8Array; }));
    var $primitive = $union($number, $string, $null, $undefined, $bigint, $boolean, $symbol);
    var $json = (function () {
        var $jsonArr = ($array($any));
        var $jsonRecord = ($record($string, $any));
        var $json2 = $union($number, $string, $null, $boolean, $jsonArr, $jsonRecord);
        $jsonArr.shape = $json2;
        $jsonRecord.shape.values = $json2;
        return $json2;
    })();
    var $ = function (o) {
        if ($$schema.check(o)) {
            return (o);
        }
        else if ($objectAny.check(o)) {
            var o2 = {};
            for (var k in o) {
                o2[k] = $(o[k]);
            }
            return ($object(o2));
        }
        else if ($arrayAny.check(o)) {
            return ($union.apply(void 0, __spreadArray([], __read(o.map($)), false)));
        }
        else if ($primitive.check(o)) {
            return ($literal(o));
        }
        else if ($function.check(o)) {
            return ($constructedBy(o));
        }
        unexpectedCase();
    };
    var assert = production ? function () {
    } : function (o, schema) {
        var err = new ValidationError();
        if (!schema.check(o, err)) {
            throw create3("Expected value to be of type ".concat(schema.constructor.name, ".\n").concat(err.toString()));
        }
    };
    var PatternMatcher = (function () {
        function PatternMatcher($state) {
            this.patterns = [];
            this.$state = $state;
        }
        PatternMatcher.prototype.if = function (pattern, handler) {
            this.patterns.push({ if: $(pattern), h: handler });
            return this;
        };
        PatternMatcher.prototype.else = function (h) {
            return this.if($any, h);
        };
        PatternMatcher.prototype.done = function () {
            var _this = this;
            return (function (o, s) {
                for (var i = 0; i < _this.patterns.length; i++) {
                    var p = _this.patterns[i];
                    if (p.if.check(o)) {
                        return p.h(o, s);
                    }
                }
                throw create3("Unhandled pattern");
            });
        };
        return PatternMatcher;
    }());
    var match = function (state) { return new PatternMatcher(state); };
    var _random = (match($any).if($$number, function (_o, gen) { return int53(gen, MIN_SAFE_INTEGER, MAX_SAFE_INTEGER); }).if($$string, function (_o, gen) { return word(gen); }).if($$boolean, function (_o, gen) { return bool(gen); }).if($$bigint, function (_o, gen) { return BigInt(int53(gen, MIN_SAFE_INTEGER, MAX_SAFE_INTEGER)); }).if($$union, function (o, gen) { return random(gen, oneOf(gen, o.shape)); }).if($$object, function (o, gen) {
        var res = {};
        for (var k in o.shape) {
            var prop = o.shape[k];
            if ($$optional.check(prop)) {
                if (bool(gen)) {
                    continue;
                }
                prop = prop.shape;
            }
            res[k] = _random(prop, gen);
        }
        return res;
    }).if($$array, function (o, gen) {
        var arr = [];
        var n = int32(gen, 0, 42);
        for (var i = 0; i < n; i++) {
            arr.push(random(gen, o.shape));
        }
        return arr;
    }).if($$literal, function (o, gen) {
        return oneOf(gen, o.shape);
    }).if($$null, function (o, gen) {
        return null;
    }).if($$lambda, function (o, gen) {
        var res = random(gen, o.res);
        return function () { return res; };
    }).if($$any, function (o, gen) { return random(gen, oneOf(gen, [
        $number,
        $string,
        $null,
        $undefined,
        $bigint,
        $boolean,
        $array($number),
        $record($union("a", "b", "c"), $number)
    ])); }).if($$record, function (o, gen) {
        var res = {};
        var keysN = int53(gen, 0, 3);
        for (var i = 0; i < keysN; i++) {
            var key = random(gen, o.shape.keys);
            var val = random(gen, o.shape.values);
            res[key] = val;
        }
        return res;
    }).done());
    var random = function (gen, schema) { return (_random($(schema), gen)); };
    var doc = (typeof document !== "undefined" ? document : {});
    var $fragment = $custom(function (el) { return el.nodeType === DOCUMENT_FRAGMENT_NODE; });
    var domParser = (typeof DOMParser !== "undefined" ? new DOMParser() : null);
    var $element = $custom(function (el) { return el.nodeType === ELEMENT_NODE; });
    var $text = $custom(function (el) { return el.nodeType === TEXT_NODE; });
    var mapToStyleString = function (m) { return map(m, function (value, key) { return "".concat(key, ":").concat(value, ";"); }).join(""); };
    var ELEMENT_NODE = doc.ELEMENT_NODE;
    var TEXT_NODE = doc.TEXT_NODE;
    var CDATA_SECTION_NODE = doc.CDATA_SECTION_NODE;
    var COMMENT_NODE = doc.COMMENT_NODE;
    var DOCUMENT_NODE = doc.DOCUMENT_NODE;
    var DOCUMENT_TYPE_NODE = doc.DOCUMENT_TYPE_NODE;
    var DOCUMENT_FRAGMENT_NODE = doc.DOCUMENT_FRAGMENT_NODE;
    var $node = $custom(function (el) { return el.nodeType === DOCUMENT_NODE; });
    var create6 = Symbol;
    var BOLD = create6();
    var UNBOLD = create6();
    var BLUE = create6();
    var GREY = create6();
    var GREEN = create6();
    var RED = create6();
    var PURPLE = create6();
    var ORANGE = create6();
    var UNCOLOR = create6();
    var computeNoColorLoggingArgs = function (args2) {
        var _a;
        if (args2.length === 1 && ((_a = args2[0]) == null ? void 0 : _a.constructor) === Function) {
            args2 =
                args2[0]();
        }
        var strBuilder = [];
        var logArgs = [];
        var i = 0;
        for (; i < args2.length; i++) {
            var arg = args2[i];
            if (arg === void 0) {
                break;
            }
            else if (arg.constructor === String || arg.constructor === Number) {
                strBuilder.push(arg);
            }
            else if (arg.constructor === Object) {
                break;
            }
        }
        if (i > 0) {
            logArgs.push(strBuilder.join(""));
        }
        for (; i < args2.length; i++) {
            var arg = args2[i];
            if (!(arg instanceof Symbol)) {
                logArgs.push(arg);
            }
        }
        return logArgs;
    };
    var lastLoggingTime = getUnixTime();
    var _browserStyleMap = (_l = {},
        _l[BOLD] = create5("font-weight", "bold"),
        _l[UNBOLD] = create5("font-weight", "normal"),
        _l[BLUE] = create5("color", "blue"),
        _l[GREEN] = create5("color", "green"),
        _l[GREY] = create5("color", "grey"),
        _l[RED] = create5("color", "red"),
        _l[PURPLE] = create5("color", "purple"),
        _l[ORANGE] = create5("color", "orange"),
        _l[UNCOLOR] = create5("color", "black"),
        _l);
    var computeBrowserLoggingArgs = function (args2) {
        var _a;
        if (args2.length === 1 && ((_a = args2[0]) == null ? void 0 : _a.constructor) === Function) {
            args2 =
                args2[0]();
        }
        var strBuilder = [];
        var styles = [];
        var currentStyle = create();
        var logArgs = [];
        var i = 0;
        for (; i < args2.length; i++) {
            var arg = args2[i];
            var style = _browserStyleMap[arg];
            if (style !== void 0) {
                currentStyle.set(style.left, style.right);
            }
            else {
                if (arg === void 0) {
                    break;
                }
                if (arg.constructor === String || arg.constructor === Number) {
                    var style2 = mapToStyleString(currentStyle);
                    if (i > 0 || style2.length > 0) {
                        strBuilder.push("%c" + arg);
                        styles.push(style2);
                    }
                    else {
                        strBuilder.push(arg);
                    }
                }
                else {
                    break;
                }
            }
        }
        if (i > 0) {
            logArgs = styles;
            logArgs.unshift(strBuilder.join(""));
        }
        for (; i < args2.length; i++) {
            var arg = args2[i];
            if (!(arg instanceof Symbol)) {
                logArgs.push(arg);
            }
        }
        return logArgs;
    };
    var computeLoggingArgs = supportsColor ? computeBrowserLoggingArgs : computeNoColorLoggingArgs;
    var print = function () {
        var args2 = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            args2[_l] = arguments[_l];
        }
        console.log.apply(console, __spreadArray([], __read(computeLoggingArgs(args2)), false));
        vconsoles.forEach(function (vc) { return vc.print(args2); });
    };
    var warn = function () {
        var args2 = [];
        for (var _l = 0; _l < arguments.length; _l++) {
            args2[_l] = arguments[_l];
        }
        console.warn.apply(console, __spreadArray([], __read(computeLoggingArgs(args2)), false));
        args2.unshift(ORANGE);
        vconsoles.forEach(function (vc) { return vc.print(args2); });
    };
    var vconsoles = create2();
    var createIterator = function (next) {
        var _l;
        return (_l = {},
            _l[Symbol.iterator] = function () {
                return this;
            },
            _l.next = next,
            _l);
    };
    var iteratorFilter = function (iterator, filter) { return createIterator(function () {
        var res;
        do {
            res = iterator.next();
        } while (!res.done && !filter(res.value));
        return res;
    }); };
    var iteratorMap = function (iterator, fmap) { return createIterator(function () {
        var _l = iterator.next(), done = _l.done, value = _l.value;
        return { done: done, value: done ? void 0 : fmap(value) };
    }); };
    var DeleteItem = (function () {
        function DeleteItem(clock, len) {
            this.clock = clock;
            this.len = len;
        }
        return DeleteItem;
    }());
    var DeleteSet = (function () {
        function DeleteSet() {
            this.clients = new Map();
        }
        return DeleteSet;
    }());
    var iterateDeletedStructs = function (transaction, ds, f) { return ds.clients.forEach(function (deletes, clientid) {
        var structs = (transaction.doc.store.clients.get(clientid));
        if (structs != null) {
            var lastStruct = structs[structs.length - 1];
            var clockState = lastStruct.id.clock + lastStruct.length;
            for (var i = 0, del = deletes[i]; i < deletes.length && del.clock < clockState; del = deletes[++i]) {
                iterateStructs(transaction, structs, del.clock, del.len, f);
            }
        }
    }); };
    var findIndexDS = function (dis, clock) {
        var left = 0;
        var right = dis.length - 1;
        while (left <= right) {
            var midindex = floor((left + right) / 2);
            var mid = dis[midindex];
            var midclock = mid.clock;
            if (midclock <= clock) {
                if (clock < midclock + mid.len) {
                    return midindex;
                }
                left = midindex + 1;
            }
            else {
                right = midindex - 1;
            }
        }
        return null;
    };
    var isDeleted = function (ds, id2) {
        var dis = ds.clients.get(id2.client);
        return dis !== void 0 && findIndexDS(dis, id2.clock) !== null;
    };
    var sortAndMergeDeleteSet = function (ds) {
        ds.clients.forEach(function (dels) {
            dels.sort(function (a, b) { return a.clock - b.clock; });
            var i, j;
            for (i = 1, j = 1; i < dels.length; i++) {
                var left = dels[j - 1];
                var right = dels[i];
                if (left.clock + left.len >= right.clock) {
                    dels[j - 1] = new DeleteItem(left.clock, max(left.len, right.clock + right.len - left.clock));
                }
                else {
                    if (j < i) {
                        dels[j] = right;
                    }
                    j++;
                }
            }
            dels.length = j;
        });
    };
    var mergeDeleteSets = function (dss) {
        var merged = new DeleteSet();
        var _loop_2 = function (dssI) {
            dss[dssI].clients.forEach(function (delsLeft, client) {
                if (!merged.clients.has(client)) {
                    var dels = delsLeft.slice();
                    for (var i = dssI + 1; i < dss.length; i++) {
                        appendTo(dels, dss[i].clients.get(client) || []);
                    }
                    merged.clients.set(client, dels);
                }
            });
        };
        for (var dssI = 0; dssI < dss.length; dssI++) {
            _loop_2(dssI);
        }
        sortAndMergeDeleteSet(merged);
        return merged;
    };
    var addToDeleteSet = function (ds, client, clock, length2) {
        setIfUndefined(ds.clients, client, function () { return ([]); }).push(new DeleteItem(clock, length2));
    };
    var createDeleteSet = function () { return new DeleteSet(); };
    var createDeleteSetFromStructStore = function (ss) {
        var ds = createDeleteSet();
        ss.clients.forEach(function (structs, client) {
            var dsitems = [];
            for (var i = 0; i < structs.length; i++) {
                var struct = structs[i];
                if (struct.deleted) {
                    var clock = struct.id.clock;
                    var len = struct.length;
                    if (i + 1 < structs.length) {
                        for (var next = structs[i + 1]; i + 1 < structs.length && next.deleted; next = structs[++i + 1]) {
                            len += next.length;
                        }
                    }
                    dsitems.push(new DeleteItem(clock, len));
                }
            }
            if (dsitems.length > 0) {
                ds.clients.set(client, dsitems);
            }
        });
        return ds;
    };
    var writeDeleteSet = function (encoder, ds) {
        writeVarUint(encoder.restEncoder, ds.clients.size);
        from(ds.clients.entries()).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (_l) {
            var _m = __read(_l, 2), client = _m[0], dsitems = _m[1];
            encoder.resetDsCurVal();
            writeVarUint(encoder.restEncoder, client);
            var len = dsitems.length;
            writeVarUint(encoder.restEncoder, len);
            for (var i = 0; i < len; i++) {
                var item = dsitems[i];
                encoder.writeDsClock(item.clock);
                encoder.writeDsLen(item.len);
            }
        });
    };
    var readDeleteSet = function (decoder) {
        var ds = new DeleteSet();
        var numClients = readVarUint(decoder.restDecoder);
        for (var i = 0; i < numClients; i++) {
            decoder.resetDsCurVal();
            var client = readVarUint(decoder.restDecoder);
            var numberOfDeletes = readVarUint(decoder.restDecoder);
            if (numberOfDeletes > 0) {
                var dsField = setIfUndefined(ds.clients, client, function () { return ([]); });
                for (var i2 = 0; i2 < numberOfDeletes; i2++) {
                    dsField.push(new DeleteItem(decoder.readDsClock(), decoder.readDsLen()));
                }
            }
        }
        return ds;
    };
    var readAndApplyDeleteSet = function (decoder, transaction, store) {
        var unappliedDS = new DeleteSet();
        var numClients = readVarUint(decoder.restDecoder);
        for (var i = 0; i < numClients; i++) {
            decoder.resetDsCurVal();
            var client = readVarUint(decoder.restDecoder);
            var numberOfDeletes = readVarUint(decoder.restDecoder);
            var structs = store.clients.get(client) || [];
            var state = getState(store, client);
            for (var i2 = 0; i2 < numberOfDeletes; i2++) {
                var clock = decoder.readDsClock();
                var clockEnd = clock + decoder.readDsLen();
                if (clock < state) {
                    if (state < clockEnd) {
                        addToDeleteSet(unappliedDS, client, state, clockEnd - state);
                    }
                    var index = findIndexSS(structs, clock);
                    var struct = structs[index];
                    if (!struct.deleted && struct.id.clock < clock) {
                        structs.splice(index + 1, 0, splitItem(transaction, struct, clock - struct.id.clock));
                        index++;
                    }
                    while (index < structs.length) {
                        struct = structs[index++];
                        if (struct.id.clock < clockEnd) {
                            if (!struct.deleted) {
                                if (clockEnd < struct.id.clock + struct.length) {
                                    structs.splice(index, 0, splitItem(transaction, struct, clockEnd - struct.id.clock));
                                }
                                struct.delete(transaction);
                            }
                        }
                        else {
                            break;
                        }
                    }
                }
                else {
                    addToDeleteSet(unappliedDS, client, clock, clockEnd - clock);
                }
            }
        }
        if (unappliedDS.clients.size > 0) {
            var ds = new UpdateEncoderV2();
            writeVarUint(ds.restEncoder, 0);
            writeDeleteSet(ds, unappliedDS);
            return ds.toUint8Array();
        }
        return null;
    };
    var generateNewClientId = uint32;
    var Doc = (function (_super) {
        __extends(_Doc, _super);
        function _Doc(_l) {
            var _m = _l === void 0 ? {} : _l, _p = _m.guid, guid = _p === void 0 ? uuidv4() : _p, _q = _m.collectionid, collectionid = _q === void 0 ? null : _q, _s = _m.gc, gc = _s === void 0 ? true : _s, _u = _m.gcFilter, gcFilter = _u === void 0 ? function () { return true; } : _u, _v = _m.meta, meta = _v === void 0 ? null : _v, _w = _m.autoLoad, autoLoad = _w === void 0 ? false : _w, _x = _m.shouldLoad, shouldLoad = _x === void 0 ? true : _x;
            var _this = _super.call(this) || this;
            _this.gc = gc;
            _this.gcFilter = gcFilter;
            _this.clientID = generateNewClientId();
            _this.guid = guid;
            _this.collectionid = collectionid;
            _this.share = new Map();
            _this.store = new StructStore();
            _this._transaction = null;
            _this._transactionCleanups = [];
            _this.subdocs = new Set();
            _this._item = null;
            _this.shouldLoad = shouldLoad;
            _this.autoLoad = autoLoad;
            _this.meta = meta;
            _this.isLoaded = false;
            _this.isSynced = false;
            _this.isDestroyed = false;
            _this.whenLoaded = create4(function (resolve) {
                _this.on("load", function () {
                    _this.isLoaded = true;
                    resolve(_this);
                });
            });
            var provideSyncedPromise = function () { return create4(function (resolve) {
                var eventHandler = function (isSynced) {
                    if (isSynced === void 0 || isSynced === true) {
                        _this.off("sync", eventHandler);
                        resolve();
                    }
                };
                _this.on("sync", eventHandler);
            }); };
            _this.on("sync", function (isSynced) {
                if (isSynced === false && _this.isSynced) {
                    _this.whenSynced = provideSyncedPromise();
                }
                _this.isSynced = isSynced === void 0 || isSynced === true;
                if (_this.isSynced && !_this.isLoaded) {
                    _this.emit("load", [_this]);
                }
            });
            _this.whenSynced = provideSyncedPromise();
            return _this;
        }
        _Doc.prototype.load = function () {
            var _this = this;
            var item = this._item;
            if (item !== null && !this.shouldLoad) {
                transact(item.parent.doc, function (transaction) {
                    transaction.subdocsLoaded.add(_this);
                }, null, true);
            }
            this.shouldLoad = true;
        };
        _Doc.prototype.getSubdocs = function () {
            return this.subdocs;
        };
        _Doc.prototype.getSubdocGuids = function () {
            return new Set(from(this.subdocs).map(function (doc2) { return doc2.guid; }));
        };
        _Doc.prototype.transact = function (f, origin) {
            if (origin === void 0) { origin = null; }
            return transact(this, f, origin);
        };
        _Doc.prototype.get = function (name, TypeConstructor) {
            var _this = this;
            if (TypeConstructor === void 0) { TypeConstructor = (AbstractType); }
            var type = setIfUndefined(this.share, name, function () {
                var t = new TypeConstructor();
                t._integrate(_this, null);
                return t;
            });
            var Constr = type.constructor;
            if (TypeConstructor !== AbstractType && Constr !== TypeConstructor) {
                if (Constr === AbstractType) {
                    var t_1 = new TypeConstructor();
                    t_1._map = type._map;
                    type._map.forEach(function (n) {
                        for (; n !== null; n = n.left) {
                            n.parent = t_1;
                        }
                    });
                    t_1._start = type._start;
                    for (var n = t_1._start; n !== null; n = n.right) {
                        n.parent = t_1;
                    }
                    t_1._length = type._length;
                    this.share.set(name, t_1);
                    t_1._integrate(this, null);
                    return (t_1);
                }
                else {
                    throw new Error("Type with the name ".concat(name, " has already been defined with a different constructor"));
                }
            }
            return (type);
        };
        _Doc.prototype.getArray = function (name) {
            if (name === void 0) { name = ""; }
            return (this.get(name, YArray));
        };
        _Doc.prototype.getText = function (name) {
            if (name === void 0) { name = ""; }
            return this.get(name, YText);
        };
        _Doc.prototype.getMap = function (name) {
            if (name === void 0) { name = ""; }
            return (this.get(name, YMap));
        };
        _Doc.prototype.getXmlElement = function (name) {
            if (name === void 0) { name = ""; }
            return (this.get(name, YXmlElement));
        };
        _Doc.prototype.getXmlFragment = function (name) {
            if (name === void 0) { name = ""; }
            return this.get(name, YXmlFragment);
        };
        _Doc.prototype.toJSON = function () {
            var doc2 = {};
            this.share.forEach(function (value, key) {
                doc2[key] = value.toJSON();
            });
            return doc2;
        };
        _Doc.prototype.destroy = function () {
            var _this = this;
            this.isDestroyed = true;
            from(this.subdocs).forEach(function (subdoc) { return subdoc.destroy(); });
            var item = this._item;
            if (item !== null) {
                this._item = null;
                var content_1 = (item.content);
                content_1.doc = new _Doc(__assign(__assign({ guid: this.guid }, content_1.opts), { shouldLoad: false }));
                content_1.doc._item = item;
                transact(item.parent.doc, function (transaction) {
                    var doc2 = content_1.doc;
                    if (!item.deleted) {
                        transaction.subdocsAdded.add(doc2);
                    }
                    transaction.subdocsRemoved.add(_this);
                }, null, true);
            }
            this.emit("destroyed", [true]);
            this.emit("destroy", [this]);
            _super.prototype.destroy.call(this);
        };
        return _Doc;
    }(ObservableV2));
    var DSDecoderV1 = (function () {
        function DSDecoderV1(decoder) {
            this.restDecoder = decoder;
        }
        DSDecoderV1.prototype.resetDsCurVal = function () {
        };
        DSDecoderV1.prototype.readDsClock = function () {
            return readVarUint(this.restDecoder);
        };
        DSDecoderV1.prototype.readDsLen = function () {
            return readVarUint(this.restDecoder);
        };
        return DSDecoderV1;
    }());
    var UpdateDecoderV1 = (function (_super) {
        __extends(UpdateDecoderV1, _super);
        function UpdateDecoderV1() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        UpdateDecoderV1.prototype.readLeftID = function () {
            return createID(readVarUint(this.restDecoder), readVarUint(this.restDecoder));
        };
        UpdateDecoderV1.prototype.readRightID = function () {
            return createID(readVarUint(this.restDecoder), readVarUint(this.restDecoder));
        };
        UpdateDecoderV1.prototype.readClient = function () {
            return readVarUint(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readInfo = function () {
            return readUint8(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readString = function () {
            return readVarString(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readParentInfo = function () {
            return readVarUint(this.restDecoder) === 1;
        };
        UpdateDecoderV1.prototype.readTypeRef = function () {
            return readVarUint(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readLen = function () {
            return readVarUint(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readAny = function () {
            return readAny(this.restDecoder);
        };
        UpdateDecoderV1.prototype.readBuf = function () {
            return copyUint8Array(readVarUint8Array(this.restDecoder));
        };
        UpdateDecoderV1.prototype.readJSON = function () {
            return JSON.parse(readVarString(this.restDecoder));
        };
        UpdateDecoderV1.prototype.readKey = function () {
            return readVarString(this.restDecoder);
        };
        return UpdateDecoderV1;
    }(DSDecoderV1));
    var DSDecoderV2 = (function () {
        function DSDecoderV2(decoder) {
            this.dsCurrVal = 0;
            this.restDecoder = decoder;
        }
        DSDecoderV2.prototype.resetDsCurVal = function () {
            this.dsCurrVal = 0;
        };
        DSDecoderV2.prototype.readDsClock = function () {
            this.dsCurrVal += readVarUint(this.restDecoder);
            return this.dsCurrVal;
        };
        DSDecoderV2.prototype.readDsLen = function () {
            var diff = readVarUint(this.restDecoder) + 1;
            this.dsCurrVal += diff;
            return diff;
        };
        return DSDecoderV2;
    }());
    var UpdateDecoderV2 = (function (_super) {
        __extends(UpdateDecoderV2, _super);
        function UpdateDecoderV2(decoder) {
            var _this = _super.call(this, decoder) || this;
            _this.keys = [];
            readVarUint(decoder);
            _this.keyClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
            _this.clientDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
            _this.leftClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
            _this.rightClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
            _this.infoDecoder = new RleDecoder(readVarUint8Array(decoder), readUint8);
            _this.stringDecoder = new StringDecoder(readVarUint8Array(decoder));
            _this.parentInfoDecoder = new RleDecoder(readVarUint8Array(decoder), readUint8);
            _this.typeRefDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
            _this.lenDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
            return _this;
        }
        UpdateDecoderV2.prototype.readLeftID = function () {
            return new ID(this.clientDecoder.read(), this.leftClockDecoder.read());
        };
        UpdateDecoderV2.prototype.readRightID = function () {
            return new ID(this.clientDecoder.read(), this.rightClockDecoder.read());
        };
        UpdateDecoderV2.prototype.readClient = function () {
            return this.clientDecoder.read();
        };
        UpdateDecoderV2.prototype.readInfo = function () {
            return (this.infoDecoder.read());
        };
        UpdateDecoderV2.prototype.readString = function () {
            return this.stringDecoder.read();
        };
        UpdateDecoderV2.prototype.readParentInfo = function () {
            return this.parentInfoDecoder.read() === 1;
        };
        UpdateDecoderV2.prototype.readTypeRef = function () {
            return this.typeRefDecoder.read();
        };
        UpdateDecoderV2.prototype.readLen = function () {
            return this.lenDecoder.read();
        };
        UpdateDecoderV2.prototype.readAny = function () {
            return readAny(this.restDecoder);
        };
        UpdateDecoderV2.prototype.readBuf = function () {
            return readVarUint8Array(this.restDecoder);
        };
        UpdateDecoderV2.prototype.readJSON = function () {
            return readAny(this.restDecoder);
        };
        UpdateDecoderV2.prototype.readKey = function () {
            var keyClock = this.keyClockDecoder.read();
            if (keyClock < this.keys.length) {
                return this.keys[keyClock];
            }
            else {
                var key = this.stringDecoder.read();
                this.keys.push(key);
                return key;
            }
        };
        return UpdateDecoderV2;
    }(DSDecoderV2));
    var DSEncoderV1 = (function () {
        function DSEncoderV1() {
            this.restEncoder = createEncoder();
        }
        DSEncoderV1.prototype.toUint8Array = function () {
            return toUint8Array(this.restEncoder);
        };
        DSEncoderV1.prototype.resetDsCurVal = function () {
        };
        DSEncoderV1.prototype.writeDsClock = function (clock) {
            writeVarUint(this.restEncoder, clock);
        };
        DSEncoderV1.prototype.writeDsLen = function (len) {
            writeVarUint(this.restEncoder, len);
        };
        return DSEncoderV1;
    }());
    var UpdateEncoderV1 = (function (_super) {
        __extends(UpdateEncoderV1, _super);
        function UpdateEncoderV1() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        UpdateEncoderV1.prototype.writeLeftID = function (id2) {
            writeVarUint(this.restEncoder, id2.client);
            writeVarUint(this.restEncoder, id2.clock);
        };
        UpdateEncoderV1.prototype.writeRightID = function (id2) {
            writeVarUint(this.restEncoder, id2.client);
            writeVarUint(this.restEncoder, id2.clock);
        };
        UpdateEncoderV1.prototype.writeClient = function (client) {
            writeVarUint(this.restEncoder, client);
        };
        UpdateEncoderV1.prototype.writeInfo = function (info) {
            writeUint8(this.restEncoder, info);
        };
        UpdateEncoderV1.prototype.writeString = function (s) {
            writeVarString(this.restEncoder, s);
        };
        UpdateEncoderV1.prototype.writeParentInfo = function (isYKey) {
            writeVarUint(this.restEncoder, isYKey ? 1 : 0);
        };
        UpdateEncoderV1.prototype.writeTypeRef = function (info) {
            writeVarUint(this.restEncoder, info);
        };
        UpdateEncoderV1.prototype.writeLen = function (len) {
            writeVarUint(this.restEncoder, len);
        };
        UpdateEncoderV1.prototype.writeAny = function (any2) {
            writeAny(this.restEncoder, any2);
        };
        UpdateEncoderV1.prototype.writeBuf = function (buf) {
            writeVarUint8Array(this.restEncoder, buf);
        };
        UpdateEncoderV1.prototype.writeJSON = function (embed) {
            writeVarString(this.restEncoder, JSON.stringify(embed));
        };
        UpdateEncoderV1.prototype.writeKey = function (key) {
            writeVarString(this.restEncoder, key);
        };
        return UpdateEncoderV1;
    }(DSEncoderV1));
    var DSEncoderV2 = (function () {
        function DSEncoderV2() {
            this.restEncoder = createEncoder();
            this.dsCurrVal = 0;
        }
        DSEncoderV2.prototype.toUint8Array = function () {
            return toUint8Array(this.restEncoder);
        };
        DSEncoderV2.prototype.resetDsCurVal = function () {
            this.dsCurrVal = 0;
        };
        DSEncoderV2.prototype.writeDsClock = function (clock) {
            var diff = clock - this.dsCurrVal;
            this.dsCurrVal = clock;
            writeVarUint(this.restEncoder, diff);
        };
        DSEncoderV2.prototype.writeDsLen = function (len) {
            if (len === 0) {
                unexpectedCase();
            }
            writeVarUint(this.restEncoder, len - 1);
            this.dsCurrVal += len;
        };
        return DSEncoderV2;
    }());
    var UpdateEncoderV2 = (function (_super) {
        __extends(UpdateEncoderV2, _super);
        function UpdateEncoderV2() {
            var _this = _super.call(this) || this;
            _this.keyMap = new Map();
            _this.keyClock = 0;
            _this.keyClockEncoder = new IntDiffOptRleEncoder();
            _this.clientEncoder = new UintOptRleEncoder();
            _this.leftClockEncoder = new IntDiffOptRleEncoder();
            _this.rightClockEncoder = new IntDiffOptRleEncoder();
            _this.infoEncoder = new RleEncoder(writeUint8);
            _this.stringEncoder = new StringEncoder();
            _this.parentInfoEncoder = new RleEncoder(writeUint8);
            _this.typeRefEncoder = new UintOptRleEncoder();
            _this.lenEncoder = new UintOptRleEncoder();
            return _this;
        }
        UpdateEncoderV2.prototype.toUint8Array = function () {
            var encoder = createEncoder();
            writeVarUint(encoder, 0);
            writeVarUint8Array(encoder, this.keyClockEncoder.toUint8Array());
            writeVarUint8Array(encoder, this.clientEncoder.toUint8Array());
            writeVarUint8Array(encoder, this.leftClockEncoder.toUint8Array());
            writeVarUint8Array(encoder, this.rightClockEncoder.toUint8Array());
            writeVarUint8Array(encoder, toUint8Array(this.infoEncoder));
            writeVarUint8Array(encoder, this.stringEncoder.toUint8Array());
            writeVarUint8Array(encoder, toUint8Array(this.parentInfoEncoder));
            writeVarUint8Array(encoder, this.typeRefEncoder.toUint8Array());
            writeVarUint8Array(encoder, this.lenEncoder.toUint8Array());
            writeUint8Array(encoder, toUint8Array(this.restEncoder));
            return toUint8Array(encoder);
        };
        UpdateEncoderV2.prototype.writeLeftID = function (id2) {
            this.clientEncoder.write(id2.client);
            this.leftClockEncoder.write(id2.clock);
        };
        UpdateEncoderV2.prototype.writeRightID = function (id2) {
            this.clientEncoder.write(id2.client);
            this.rightClockEncoder.write(id2.clock);
        };
        UpdateEncoderV2.prototype.writeClient = function (client) {
            this.clientEncoder.write(client);
        };
        UpdateEncoderV2.prototype.writeInfo = function (info) {
            this.infoEncoder.write(info);
        };
        UpdateEncoderV2.prototype.writeString = function (s) {
            this.stringEncoder.write(s);
        };
        UpdateEncoderV2.prototype.writeParentInfo = function (isYKey) {
            this.parentInfoEncoder.write(isYKey ? 1 : 0);
        };
        UpdateEncoderV2.prototype.writeTypeRef = function (info) {
            this.typeRefEncoder.write(info);
        };
        UpdateEncoderV2.prototype.writeLen = function (len) {
            this.lenEncoder.write(len);
        };
        UpdateEncoderV2.prototype.writeAny = function (any2) {
            writeAny(this.restEncoder, any2);
        };
        UpdateEncoderV2.prototype.writeBuf = function (buf) {
            writeVarUint8Array(this.restEncoder, buf);
        };
        UpdateEncoderV2.prototype.writeJSON = function (embed) {
            writeAny(this.restEncoder, embed);
        };
        UpdateEncoderV2.prototype.writeKey = function (key) {
            var clock = this.keyMap.get(key);
            if (clock === void 0) {
                this.keyClockEncoder.write(this.keyClock++);
                this.stringEncoder.write(key);
            }
            else {
                this.keyClockEncoder.write(clock);
            }
        };
        return UpdateEncoderV2;
    }(DSEncoderV2));
    var writeStructs = function (encoder, structs, client, clock) {
        clock = max(clock, structs[0].id.clock);
        var startNewStructs = findIndexSS(structs, clock);
        writeVarUint(encoder.restEncoder, structs.length - startNewStructs);
        encoder.writeClient(client);
        writeVarUint(encoder.restEncoder, clock);
        var firstStruct = structs[startNewStructs];
        firstStruct.write(encoder, clock - firstStruct.id.clock);
        for (var i = startNewStructs + 1; i < structs.length; i++) {
            structs[i].write(encoder, 0);
        }
    };
    var writeClientsStructs = function (encoder, store, _sm) {
        var sm = new Map();
        _sm.forEach(function (clock, client) {
            if (getState(store, client) > clock) {
                sm.set(client, clock);
            }
        });
        getStateVector(store).forEach(function (_clock, client) {
            if (!_sm.has(client)) {
                sm.set(client, 0);
            }
        });
        writeVarUint(encoder.restEncoder, sm.size);
        from(sm.entries()).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (_l) {
            var _m = __read(_l, 2), client = _m[0], clock = _m[1];
            writeStructs(encoder, store.clients.get(client), client, clock);
        });
    };
    var readClientsStructRefs = function (decoder, doc2) {
        var clientRefs = create();
        var numOfStateUpdates = readVarUint(decoder.restDecoder);
        for (var i = 0; i < numOfStateUpdates; i++) {
            var numberOfStructs = readVarUint(decoder.restDecoder);
            var refs = new Array(numberOfStructs);
            var client = decoder.readClient();
            var clock = readVarUint(decoder.restDecoder);
            clientRefs.set(client, { i: 0, refs: refs });
            for (var i2 = 0; i2 < numberOfStructs; i2++) {
                var info = decoder.readInfo();
                switch (BITS5 & info) {
                    case 0: {
                        var len = decoder.readLen();
                        refs[i2] = new GC(createID(client, clock), len);
                        clock += len;
                        break;
                    }
                    case 10: {
                        var len = readVarUint(decoder.restDecoder);
                        refs[i2] = new Skip(createID(client, clock), len);
                        clock += len;
                        break;
                    }
                    default: {
                        var cantCopyParentInfo = (info & (BIT7 | BIT8)) === 0;
                        var struct = new Item(createID(client, clock), null, (info & BIT8) === BIT8 ? decoder.readLeftID() : null, null, (info & BIT7) === BIT7 ? decoder.readRightID() : null, cantCopyParentInfo ? decoder.readParentInfo() ? doc2.get(decoder.readString()) : decoder.readLeftID() : null, cantCopyParentInfo && (info & BIT6) === BIT6 ? decoder.readString() : null, readItemContent(decoder, info));
                        refs[i2] = struct;
                        clock += struct.length;
                    }
                }
            }
        }
        return clientRefs;
    };
    var integrateStructs = function (transaction, store, clientsStructRefs) {
        var stack = [];
        var clientsStructRefsIds = from(clientsStructRefs.keys()).sort(function (a, b) { return a - b; });
        if (clientsStructRefsIds.length === 0) {
            return null;
        }
        var getNextStructTarget = function () {
            if (clientsStructRefsIds.length === 0) {
                return null;
            }
            var nextStructsTarget = (clientsStructRefs.get(clientsStructRefsIds[clientsStructRefsIds.length - 1]));
            while (nextStructsTarget.refs.length === nextStructsTarget.i) {
                clientsStructRefsIds.pop();
                if (clientsStructRefsIds.length > 0) {
                    nextStructsTarget =
                        clientsStructRefs.get(clientsStructRefsIds[clientsStructRefsIds.length - 1]);
                }
                else {
                    return null;
                }
            }
            return nextStructsTarget;
        };
        var curStructsTarget = getNextStructTarget();
        if (curStructsTarget === null) {
            return null;
        }
        var restStructs = new StructStore();
        var missingSV = new Map();
        var updateMissingSv = function (client, clock) {
            var mclock = missingSV.get(client);
            if (mclock == null || mclock > clock) {
                missingSV.set(client, clock);
            }
        };
        var stackHead = (curStructsTarget.refs[curStructsTarget.i++]);
        var state = new Map();
        var addStackToRestSS = function () {
            var e_6, _l;
            var _loop_3 = function (item) {
                var client = item.id.client;
                var inapplicableItems = clientsStructRefs.get(client);
                if (inapplicableItems) {
                    inapplicableItems.i--;
                    restStructs.clients.set(client, inapplicableItems.refs.slice(inapplicableItems.i));
                    clientsStructRefs.delete(client);
                    inapplicableItems.i = 0;
                    inapplicableItems.refs = [];
                }
                else {
                    restStructs.clients.set(client, [item]);
                }
                clientsStructRefsIds = clientsStructRefsIds.filter(function (c) { return c !== client; });
            };
            try {
                for (var stack_1 = __values(stack), stack_1_1 = stack_1.next(); !stack_1_1.done; stack_1_1 = stack_1.next()) {
                    var item = stack_1_1.value;
                    _loop_3(item);
                }
            }
            catch (e_6_1) { e_6 = { error: e_6_1 }; }
            finally {
                try {
                    if (stack_1_1 && !stack_1_1.done && (_l = stack_1.return)) _l.call(stack_1);
                }
                finally { if (e_6) throw e_6.error; }
            }
            stack.length = 0;
        };
        while (true) {
            if (stackHead.constructor !== Skip) {
                var localClock = setIfUndefined(state, stackHead.id.client, function () { return getState(store, stackHead.id.client); });
                var offset = localClock - stackHead.id.clock;
                if (offset < 0) {
                    stack.push(stackHead);
                    updateMissingSv(stackHead.id.client, stackHead.id.clock - 1);
                    addStackToRestSS();
                }
                else {
                    var missing = stackHead.getMissing(transaction, store);
                    if (missing !== null) {
                        stack.push(stackHead);
                        var structRefs = clientsStructRefs.get(missing) || { refs: [], i: 0 };
                        if (structRefs.refs.length === structRefs.i) {
                            updateMissingSv(missing, getState(store, missing));
                            addStackToRestSS();
                        }
                        else {
                            stackHead = structRefs.refs[structRefs.i++];
                            continue;
                        }
                    }
                    else if (offset === 0 || offset < stackHead.length) {
                        stackHead.integrate(transaction, offset);
                        state.set(stackHead.id.client, stackHead.id.clock + stackHead.length);
                    }
                }
            }
            if (stack.length > 0) {
                stackHead =
                    stack.pop();
            }
            else if (curStructsTarget !== null && curStructsTarget.i < curStructsTarget.refs.length) {
                stackHead =
                    curStructsTarget.refs[curStructsTarget.i++];
            }
            else {
                curStructsTarget = getNextStructTarget();
                if (curStructsTarget === null) {
                    break;
                }
                else {
                    stackHead =
                        curStructsTarget.refs[curStructsTarget.i++];
                }
            }
        }
        if (restStructs.clients.size > 0) {
            var encoder = new UpdateEncoderV2();
            writeClientsStructs(encoder, restStructs, new Map());
            writeVarUint(encoder.restEncoder, 0);
            return { missing: missingSV, update: encoder.toUint8Array() };
        }
        return null;
    };
    var writeStructsFromTransaction = function (encoder, transaction) { return writeClientsStructs(encoder, transaction.doc.store, transaction.beforeState); };
    var readUpdateV2 = function (decoder, ydoc, transactionOrigin, structDecoder) {
        if (structDecoder === void 0) { structDecoder = new UpdateDecoderV2(decoder); }
        return transact(ydoc, function (transaction) {
            var e_7, _l, e_8, _m;
            transaction.local = false;
            var retry = false;
            var doc2 = transaction.doc;
            var store = doc2.store;
            var ss = readClientsStructRefs(structDecoder, doc2);
            var restStructs = integrateStructs(transaction, store, ss);
            var pending = store.pendingStructs;
            if (pending) {
                try {
                    for (var _p = __values(pending.missing), _q = _p.next(); !_q.done; _q = _p.next()) {
                        var _s = __read(_q.value, 2), client = _s[0], clock = _s[1];
                        if (clock < getState(store, client)) {
                            retry = true;
                            break;
                        }
                    }
                }
                catch (e_7_1) { e_7 = { error: e_7_1 }; }
                finally {
                    try {
                        if (_q && !_q.done && (_l = _p.return)) _l.call(_p);
                    }
                    finally { if (e_7) throw e_7.error; }
                }
                if (restStructs) {
                    try {
                        for (var _u = __values(restStructs.missing), _v = _u.next(); !_v.done; _v = _u.next()) {
                            var _w = __read(_v.value, 2), client = _w[0], clock = _w[1];
                            var mclock = pending.missing.get(client);
                            if (mclock == null || mclock > clock) {
                                pending.missing.set(client, clock);
                            }
                        }
                    }
                    catch (e_8_1) { e_8 = { error: e_8_1 }; }
                    finally {
                        try {
                            if (_v && !_v.done && (_m = _u.return)) _m.call(_u);
                        }
                        finally { if (e_8) throw e_8.error; }
                    }
                    pending.update = mergeUpdatesV2([pending.update, restStructs.update]);
                }
            }
            else {
                store.pendingStructs = restStructs;
            }
            var dsRest = readAndApplyDeleteSet(structDecoder, transaction, store);
            if (store.pendingDs) {
                var pendingDSUpdate = new UpdateDecoderV2(createDecoder(store.pendingDs));
                readVarUint(pendingDSUpdate.restDecoder);
                var dsRest2 = readAndApplyDeleteSet(pendingDSUpdate, transaction, store);
                if (dsRest && dsRest2) {
                    store.pendingDs = mergeUpdatesV2([dsRest, dsRest2]);
                }
                else {
                    store.pendingDs = dsRest || dsRest2;
                }
            }
            else {
                store.pendingDs = dsRest;
            }
            if (retry) {
                var update = (store.pendingStructs.update);
                store.pendingStructs = null;
                applyUpdateV2(transaction.doc, update);
            }
        }, transactionOrigin, false);
    };
    var applyUpdateV2 = function (ydoc, update, transactionOrigin, YDecoder) {
        if (YDecoder === void 0) { YDecoder = UpdateDecoderV2; }
        var decoder = createDecoder(update);
        readUpdateV2(decoder, ydoc, transactionOrigin, new YDecoder(decoder));
    };
    var applyUpdate = function (ydoc, update, transactionOrigin) { return applyUpdateV2(ydoc, update, transactionOrigin, UpdateDecoderV1); };
    var writeStateAsUpdate = function (encoder, doc2, targetStateVector) {
        if (targetStateVector === void 0) { targetStateVector = new Map(); }
        writeClientsStructs(encoder, doc2.store, targetStateVector);
        writeDeleteSet(encoder, createDeleteSetFromStructStore(doc2.store));
    };
    var encodeStateAsUpdateV2 = function (doc2, encodedTargetStateVector, encoder) {
        if (encodedTargetStateVector === void 0) { encodedTargetStateVector = new Uint8Array([0]); }
        if (encoder === void 0) { encoder = new UpdateEncoderV2(); }
        var targetStateVector = decodeStateVector(encodedTargetStateVector);
        writeStateAsUpdate(encoder, doc2, targetStateVector);
        var updates = [encoder.toUint8Array()];
        if (doc2.store.pendingDs) {
            updates.push(doc2.store.pendingDs);
        }
        if (doc2.store.pendingStructs) {
            updates.push(diffUpdateV2(doc2.store.pendingStructs.update, encodedTargetStateVector));
        }
        if (updates.length > 1) {
            if (encoder.constructor === UpdateEncoderV1) {
                return mergeUpdates(updates.map(function (update, i) { return i === 0 ? update : convertUpdateFormatV2ToV1(update); }));
            }
            else if (encoder.constructor === UpdateEncoderV2) {
                return mergeUpdatesV2(updates);
            }
        }
        return updates[0];
    };
    var encodeStateAsUpdate = function (doc2, encodedTargetStateVector) { return encodeStateAsUpdateV2(doc2, encodedTargetStateVector, new UpdateEncoderV1()); };
    var readStateVector = function (decoder) {
        var ss = new Map();
        var ssLength = readVarUint(decoder.restDecoder);
        for (var i = 0; i < ssLength; i++) {
            var client = readVarUint(decoder.restDecoder);
            var clock = readVarUint(decoder.restDecoder);
            ss.set(client, clock);
        }
        return ss;
    };
    var decodeStateVector = function (decodedState) { return readStateVector(new DSDecoderV1(createDecoder(decodedState))); };
    var writeStateVector = function (encoder, sv) {
        writeVarUint(encoder.restEncoder, sv.size);
        from(sv.entries()).sort(function (a, b) { return b[0] - a[0]; }).forEach(function (_l) {
            var _m = __read(_l, 2), client = _m[0], clock = _m[1];
            writeVarUint(encoder.restEncoder, client);
            writeVarUint(encoder.restEncoder, clock);
        });
        return encoder;
    };
    var writeDocumentStateVector = function (encoder, doc2) { return writeStateVector(encoder, getStateVector(doc2.store)); };
    var encodeStateVectorV2 = function (doc2, encoder) {
        if (encoder === void 0) { encoder = new DSEncoderV2(); }
        if (doc2 instanceof Map) {
            writeStateVector(encoder, doc2);
        }
        else {
            writeDocumentStateVector(encoder, doc2);
        }
        return encoder.toUint8Array();
    };
    var encodeStateVector = function (doc2) { return encodeStateVectorV2(doc2, new DSEncoderV1()); };
    var EventHandler = (function () {
        function EventHandler() {
            this.l = [];
        }
        return EventHandler;
    }());
    var createEventHandler = function () { return new EventHandler(); };
    var addEventHandlerListener = function (eventHandler, f) { return eventHandler.l.push(f); };
    var removeEventHandlerListener = function (eventHandler, f) {
        var l = eventHandler.l;
        var len = l.length;
        eventHandler.l = l.filter(function (g) { return f !== g; });
        if (len === eventHandler.l.length) {
            console.error("[yjs] Tried to remove event handler that doesn't exist.");
        }
    };
    var callEventHandlerListeners = function (eventHandler, arg0, arg1) { return callAll(eventHandler.l, [arg0, arg1]); };
    var ID = (function () {
        function ID(client, clock) {
            this.client = client;
            this.clock = clock;
        }
        return ID;
    }());
    var compareIDs = function (a, b) { return a === b || a !== null && b !== null && a.client === b.client && a.clock === b.clock; };
    var createID = function (client, clock) { return new ID(client, clock); };
    var findRootTypeKey = function (type) {
        var e_9, _l;
        try {
            for (var _m = __values(type.doc.share.entries()), _p = _m.next(); !_p.done; _p = _m.next()) {
                var _q = __read(_p.value, 2), key = _q[0], value = _q[1];
                if (value === type) {
                    return key;
                }
            }
        }
        catch (e_9_1) { e_9 = { error: e_9_1 }; }
        finally {
            try {
                if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
            }
            finally { if (e_9) throw e_9.error; }
        }
        throw unexpectedCase();
    };
    var isParentOf = function (parent, child) {
        while (child !== null) {
            if (child.parent === parent) {
                return true;
            }
            child =
                child.parent._item;
        }
        return false;
    };
    var Snapshot = (function () {
        function Snapshot(ds, sv) {
            this.ds = ds;
            this.sv = sv;
        }
        return Snapshot;
    }());
    var createSnapshot = function (ds, sm) { return new Snapshot(ds, sm); };
    var emptySnapshot = createSnapshot(createDeleteSet(), new Map());
    var isVisible = function (item, snapshot) { return snapshot === void 0 ? !item.deleted : snapshot.sv.has(item.id.client) && (snapshot.sv.get(item.id.client) || 0) > item.id.clock && !isDeleted(snapshot.ds, item.id); };
    var splitSnapshotAffectedStructs = function (transaction, snapshot) {
        var meta = setIfUndefined(transaction.meta, splitSnapshotAffectedStructs, create2);
        var store = transaction.doc.store;
        if (!meta.has(snapshot)) {
            snapshot.sv.forEach(function (clock, client) {
                if (clock < getState(store, client)) {
                    getItemCleanStart(transaction, createID(client, clock));
                }
            });
            iterateDeletedStructs(transaction, snapshot.ds, function (_item) {
            });
            meta.add(snapshot);
        }
    };
    var StructStore = (function () {
        function StructStore() {
            this.clients = new Map();
            this.pendingStructs = null;
            this.pendingDs = null;
        }
        return StructStore;
    }());
    var getStateVector = function (store) {
        var sm = new Map();
        store.clients.forEach(function (structs, client) {
            var struct = structs[structs.length - 1];
            sm.set(client, struct.id.clock + struct.length);
        });
        return sm;
    };
    var getState = function (store, client) {
        var structs = store.clients.get(client);
        if (structs === void 0) {
            return 0;
        }
        var lastStruct = structs[structs.length - 1];
        return lastStruct.id.clock + lastStruct.length;
    };
    var addStruct = function (store, struct) {
        var structs = store.clients.get(struct.id.client);
        if (structs === void 0) {
            structs = [];
            store.clients.set(struct.id.client, structs);
        }
        else {
            var lastStruct = structs[structs.length - 1];
            if (lastStruct.id.clock + lastStruct.length !== struct.id.clock) {
                throw unexpectedCase();
            }
        }
        structs.push(struct);
    };
    var findIndexSS = function (structs, clock) {
        var left = 0;
        var right = structs.length - 1;
        var mid = structs[right];
        var midclock = mid.id.clock;
        if (midclock === clock) {
            return right;
        }
        var midindex = floor(clock / (midclock + mid.length - 1) * right);
        while (left <= right) {
            mid = structs[midindex];
            midclock = mid.id.clock;
            if (midclock <= clock) {
                if (clock < midclock + mid.length) {
                    return midindex;
                }
                left = midindex + 1;
            }
            else {
                right = midindex - 1;
            }
            midindex = floor((left + right) / 2);
        }
        throw unexpectedCase();
    };
    var find = function (store, id2) {
        var structs = store.clients.get(id2.client);
        return structs[findIndexSS(structs, id2.clock)];
    };
    var getItem = (find);
    var findIndexCleanStart = function (transaction, structs, clock) {
        var index = findIndexSS(structs, clock);
        var struct = structs[index];
        if (struct.id.clock < clock && struct instanceof Item) {
            structs.splice(index + 1, 0, splitItem(transaction, struct, clock - struct.id.clock));
            return index + 1;
        }
        return index;
    };
    var getItemCleanStart = function (transaction, id2) {
        var structs = (transaction.doc.store.clients.get(id2.client));
        return structs[findIndexCleanStart(transaction, structs, id2.clock)];
    };
    var getItemCleanEnd = function (transaction, store, id2) {
        var structs = store.clients.get(id2.client);
        var index = findIndexSS(structs, id2.clock);
        var struct = structs[index];
        if (id2.clock !== struct.id.clock + struct.length - 1 && struct.constructor !== GC) {
            structs.splice(index + 1, 0, splitItem(transaction, struct, id2.clock - struct.id.clock + 1));
        }
        return struct;
    };
    var replaceStruct = function (store, struct, newStruct) {
        var structs = (store.clients.get(struct.id.client));
        structs[findIndexSS(structs, struct.id.clock)] = newStruct;
    };
    var iterateStructs = function (transaction, structs, clockStart, len, f) {
        if (len === 0) {
            return;
        }
        var clockEnd = clockStart + len;
        var index = findIndexCleanStart(transaction, structs, clockStart);
        var struct;
        do {
            struct = structs[index++];
            if (clockEnd < struct.id.clock + struct.length) {
                findIndexCleanStart(transaction, structs, clockEnd);
            }
            f(struct);
        } while (index < structs.length && structs[index].id.clock < clockEnd);
    };
    var Transaction = (function () {
        function Transaction(doc2, origin, local) {
            this.doc = doc2;
            this.deleteSet = new DeleteSet();
            this.beforeState = getStateVector(doc2.store);
            this.afterState = new Map();
            this.changed = new Map();
            this.changedParentTypes = new Map();
            this._mergeStructs = [];
            this.origin = origin;
            this.meta = new Map();
            this.local = local;
            this.subdocsAdded = new Set();
            this.subdocsRemoved = new Set();
            this.subdocsLoaded = new Set();
            this._needFormattingCleanup = false;
        }
        return Transaction;
    }());
    var writeUpdateMessageFromTransaction = function (encoder, transaction) {
        if (transaction.deleteSet.clients.size === 0 && !any(transaction.afterState, function (clock, client) { return transaction.beforeState.get(client) !== clock; })) {
            return false;
        }
        sortAndMergeDeleteSet(transaction.deleteSet);
        writeStructsFromTransaction(encoder, transaction);
        writeDeleteSet(encoder, transaction.deleteSet);
        return true;
    };
    var addChangedTypeToTransaction = function (transaction, type, parentSub) {
        var item = type._item;
        if (item === null || item.id.clock < (transaction.beforeState.get(item.id.client) || 0) && !item.deleted) {
            setIfUndefined(transaction.changed, type, create2).add(parentSub);
        }
    };
    var tryToMergeWithLefts = function (structs, pos) {
        var right = structs[pos];
        var left = structs[pos - 1];
        var i = pos;
        for (; i > 0; right = left, left = structs[--i - 1]) {
            if (left.deleted === right.deleted && left.constructor === right.constructor) {
                if (left.mergeWith(right)) {
                    if (right instanceof Item && right.parentSub !== null &&
                        right.parent._map.get(right.parentSub) === right) {
                        right.parent._map.set(right.parentSub, left);
                    }
                    continue;
                }
            }
            break;
        }
        var merged = pos - i;
        if (merged) {
            structs.splice(pos + 1 - merged, merged);
        }
        return merged;
    };
    var tryGcDeleteSet = function (ds, store, gcFilter) {
        var e_10, _l;
        try {
            for (var _m = __values(ds.clients.entries()), _p = _m.next(); !_p.done; _p = _m.next()) {
                var _q = __read(_p.value, 2), client = _q[0], deleteItems = _q[1];
                var structs = (store.clients.get(client));
                for (var di = deleteItems.length - 1; di >= 0; di--) {
                    var deleteItem = deleteItems[di];
                    var endDeleteItemClock = deleteItem.clock + deleteItem.len;
                    for (var si = findIndexSS(structs, deleteItem.clock), struct = structs[si]; si < structs.length && struct.id.clock < endDeleteItemClock; struct = structs[++si]) {
                        var struct2 = structs[si];
                        if (deleteItem.clock + deleteItem.len <= struct2.id.clock) {
                            break;
                        }
                        if (struct2 instanceof Item && struct2.deleted && !struct2.keep && gcFilter(struct2)) {
                            struct2.gc(store, false);
                        }
                    }
                }
            }
        }
        catch (e_10_1) { e_10 = { error: e_10_1 }; }
        finally {
            try {
                if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
            }
            finally { if (e_10) throw e_10.error; }
        }
    };
    var tryMergeDeleteSet = function (ds, store) {
        ds.clients.forEach(function (deleteItems, client) {
            var structs = (store.clients.get(client));
            for (var di = deleteItems.length - 1; di >= 0; di--) {
                var deleteItem = deleteItems[di];
                var mostRightIndexToCheck = min(structs.length - 1, 1 + findIndexSS(structs, deleteItem.clock + deleteItem.len - 1));
                for (var si = mostRightIndexToCheck, struct = structs[si]; si > 0 && struct.id.clock >= deleteItem.clock; struct = structs[si]) {
                    si -= 1 + tryToMergeWithLefts(structs, si);
                }
            }
        });
    };
    var cleanupTransactions = function (transactionCleanups, i) {
        if (i < transactionCleanups.length) {
            var transaction_1 = transactionCleanups[i];
            var doc2_1 = transaction_1.doc;
            var store_1 = doc2_1.store;
            var ds = transaction_1.deleteSet;
            var mergeStructs = transaction_1._mergeStructs;
            try {
                sortAndMergeDeleteSet(ds);
                transaction_1.afterState = getStateVector(transaction_1.doc.store);
                doc2_1.emit("beforeObserverCalls", [transaction_1, doc2_1]);
                var fs_1 = [];
                transaction_1.changed.forEach(function (subs, itemtype) { return fs_1.push(function () {
                    if (itemtype._item === null || !itemtype._item.deleted) {
                        itemtype._callObserver(transaction_1, subs);
                    }
                }); });
                fs_1.push(function () {
                    transaction_1.changedParentTypes.forEach(function (events, type) {
                        if (type._dEH.l.length > 0 && (type._item === null || !type._item.deleted)) {
                            events = events.filter(function (event2) { return event2.target._item === null || !event2.target._item.deleted; });
                            events.forEach(function (event2) {
                                event2.currentTarget = type;
                                event2._path = null;
                            });
                            events.sort(function (event1, event2) { return event1.path.length - event2.path.length; });
                            fs_1.push(function () {
                                callEventHandlerListeners(type._dEH, events, transaction_1);
                            });
                        }
                    });
                    fs_1.push(function () { return doc2_1.emit("afterTransaction", [transaction_1, doc2_1]); });
                    fs_1.push(function () {
                        if (transaction_1._needFormattingCleanup) {
                            cleanupYTextAfterTransaction(transaction_1);
                        }
                    });
                });
                callAll(fs_1, []);
            }
            finally {
                if (doc2_1.gc) {
                    tryGcDeleteSet(ds, store_1, doc2_1.gcFilter);
                }
                tryMergeDeleteSet(ds, store_1);
                transaction_1.afterState.forEach(function (clock, client) {
                    var beforeClock = transaction_1.beforeState.get(client) || 0;
                    if (beforeClock !== clock) {
                        var structs = (store_1.clients.get(client));
                        var firstChangePos = max(findIndexSS(structs, beforeClock), 1);
                        for (var i2 = structs.length - 1; i2 >= firstChangePos;) {
                            i2 -= 1 + tryToMergeWithLefts(structs, i2);
                        }
                    }
                });
                for (var i2 = mergeStructs.length - 1; i2 >= 0; i2--) {
                    var _l = mergeStructs[i2].id, client = _l.client, clock = _l.clock;
                    var structs = (store_1.clients.get(client));
                    var replacedStructPos = findIndexSS(structs, clock);
                    if (replacedStructPos + 1 < structs.length) {
                        if (tryToMergeWithLefts(structs, replacedStructPos + 1) > 1) {
                            continue;
                        }
                    }
                    if (replacedStructPos > 0) {
                        tryToMergeWithLefts(structs, replacedStructPos);
                    }
                }
                if (!transaction_1.local && transaction_1.afterState.get(doc2_1.clientID) !== transaction_1.beforeState.get(doc2_1.clientID)) {
                    print(ORANGE, BOLD, "[yjs] ", UNBOLD, RED, "Changed the client-id because another client seems to be using it.");
                    doc2_1.clientID = generateNewClientId();
                }
                doc2_1.emit("afterTransactionCleanup", [transaction_1, doc2_1]);
                if (doc2_1._observers.has("update")) {
                    var encoder = new UpdateEncoderV1();
                    var hasContent2 = writeUpdateMessageFromTransaction(encoder, transaction_1);
                    if (hasContent2) {
                        doc2_1.emit("update", [encoder.toUint8Array(), transaction_1.origin, doc2_1, transaction_1]);
                    }
                }
                if (doc2_1._observers.has("updateV2")) {
                    var encoder = new UpdateEncoderV2();
                    var hasContent2 = writeUpdateMessageFromTransaction(encoder, transaction_1);
                    if (hasContent2) {
                        doc2_1.emit("updateV2", [encoder.toUint8Array(), transaction_1.origin, doc2_1, transaction_1]);
                    }
                }
                var subdocsAdded = transaction_1.subdocsAdded, subdocsLoaded = transaction_1.subdocsLoaded, subdocsRemoved = transaction_1.subdocsRemoved;
                if (subdocsAdded.size > 0 || subdocsRemoved.size > 0 || subdocsLoaded.size > 0) {
                    subdocsAdded.forEach(function (subdoc) {
                        subdoc.clientID = doc2_1.clientID;
                        if (subdoc.collectionid == null) {
                            subdoc.collectionid = doc2_1.collectionid;
                        }
                        doc2_1.subdocs.add(subdoc);
                    });
                    subdocsRemoved.forEach(function (subdoc) { return doc2_1.subdocs.delete(subdoc); });
                    doc2_1.emit("subdocs", [{ loaded: subdocsLoaded, added: subdocsAdded, removed: subdocsRemoved }, doc2_1, transaction_1]);
                    subdocsRemoved.forEach(function (subdoc) { return subdoc.destroy(); });
                }
                if (transactionCleanups.length <= i + 1) {
                    doc2_1._transactionCleanups = [];
                    doc2_1.emit("afterAllTransactions", [doc2_1, transactionCleanups]);
                }
                else {
                    cleanupTransactions(transactionCleanups, i + 1);
                }
            }
        }
    };
    var transact = function (doc2, f, origin, local) {
        if (origin === void 0) { origin = null; }
        if (local === void 0) { local = true; }
        var transactionCleanups = doc2._transactionCleanups;
        var initialCall = false;
        var result = null;
        if (doc2._transaction === null) {
            initialCall = true;
            doc2._transaction = new Transaction(doc2, origin, local);
            transactionCleanups.push(doc2._transaction);
            if (transactionCleanups.length === 1) {
                doc2.emit("beforeAllTransactions", [doc2]);
            }
            doc2.emit("beforeTransaction", [doc2._transaction, doc2]);
        }
        try {
            result = f(doc2._transaction);
        }
        finally {
            if (initialCall) {
                var finishCleanup = doc2._transaction === transactionCleanups[0];
                doc2._transaction = null;
                if (finishCleanup) {
                    cleanupTransactions(transactionCleanups, 0);
                }
            }
        }
        return result;
    };
    var StackItem = (function () {
        function StackItem(deletions, insertions) {
            this.insertions = insertions;
            this.deletions = deletions;
            this.meta = new Map();
        }
        return StackItem;
    }());
    var clearUndoManagerStackItem = function (tr, um, stackItem) {
        iterateDeletedStructs(tr, stackItem.deletions, function (item) {
            if (item instanceof Item && um.scope.some(function (type) { return type === tr.doc || isParentOf(type, item); })) {
                keepItem(item, false);
            }
        });
    };
    var popStackItem = function (undoManager, stack, eventType) {
        var _tr = null;
        var doc2 = undoManager.doc;
        var scope = undoManager.scope;
        transact(doc2, function (transaction) {
            var _loop_4 = function () {
                var store = doc2.store;
                var stackItem = (stack.pop());
                var itemsToRedo = new Set();
                var itemsToDelete = [];
                var performedChange = false;
                iterateDeletedStructs(transaction, stackItem.insertions, function (struct) {
                    if (struct instanceof Item) {
                        if (struct.redone !== null) {
                            var _l = followRedone(store, struct.id), item = _l.item, diff = _l.diff;
                            if (diff > 0) {
                                item = getItemCleanStart(transaction, createID(item.id.client, item.id.clock + diff));
                            }
                            struct = item;
                        }
                        if (!struct.deleted && scope.some(function (type) { return type === transaction.doc || isParentOf(type, struct); })) {
                            itemsToDelete.push(struct);
                        }
                    }
                });
                iterateDeletedStructs(transaction, stackItem.deletions, function (struct) {
                    if (struct instanceof Item && scope.some(function (type) { return type === transaction.doc || isParentOf(type, struct); }) &&
                        !isDeleted(stackItem.insertions, struct.id)) {
                        itemsToRedo.add(struct);
                    }
                });
                itemsToRedo.forEach(function (struct) {
                    performedChange = redoItem(transaction, struct, itemsToRedo, stackItem.insertions, undoManager.ignoreRemoteMapChanges, undoManager) !== null || performedChange;
                });
                for (var i = itemsToDelete.length - 1; i >= 0; i--) {
                    var item = itemsToDelete[i];
                    if (undoManager.deleteFilter(item)) {
                        item.delete(transaction);
                        performedChange = true;
                    }
                }
                undoManager.currStackItem = performedChange ? stackItem : null;
            };
            while (stack.length > 0 && undoManager.currStackItem === null) {
                _loop_4();
            }
            transaction.changed.forEach(function (subProps, type) {
                if (subProps.has(null) && type._searchMarker) {
                    type._searchMarker.length = 0;
                }
            });
            _tr = transaction;
        }, undoManager);
        var res = undoManager.currStackItem;
        if (res != null) {
            var changedParentTypes = _tr.changedParentTypes;
            undoManager.emit("stack-item-popped", [{ stackItem: res, type: eventType, changedParentTypes: changedParentTypes, origin: undoManager }, undoManager]);
            undoManager.currStackItem = null;
        }
        return res;
    };
    var UndoManager = (function (_super) {
        __extends(UndoManager, _super);
        function UndoManager(typeScope, _l) {
            var _m = _l === void 0 ? {} : _l, _p = _m.captureTimeout, captureTimeout = _p === void 0 ? 500 : _p, _q = _m.captureTransaction, captureTransaction = _q === void 0 ? function (_tr) { return true; } : _q, _s = _m.deleteFilter, deleteFilter = _s === void 0 ? function () { return true; } : _s, _u = _m.trackedOrigins, trackedOrigins = _u === void 0 ? new Set([null]) : _u, _v = _m.ignoreRemoteMapChanges, ignoreRemoteMapChanges = _v === void 0 ? false : _v, _w = _m.doc, doc2 = _w === void 0 ? (isArray(typeScope) ? typeScope[0].doc : typeScope instanceof Doc ? typeScope : typeScope.doc) : _w;
            var _this = _super.call(this) || this;
            _this.scope = [];
            _this.doc = doc2;
            _this.addToScope(typeScope);
            _this.deleteFilter = deleteFilter;
            trackedOrigins.add(_this);
            _this.trackedOrigins = trackedOrigins;
            _this.captureTransaction = captureTransaction;
            _this.undoStack = [];
            _this.redoStack = [];
            _this.undoing = false;
            _this.redoing = false;
            _this.currStackItem = null;
            _this.lastChange = 0;
            _this.ignoreRemoteMapChanges = ignoreRemoteMapChanges;
            _this.captureTimeout = captureTimeout;
            _this.afterTransactionHandler = function (transaction) {
                if (!_this.captureTransaction(transaction) || !_this.scope.some(function (type) { return transaction.changedParentTypes.has(type) || type === _this.doc; }) || !_this.trackedOrigins.has(transaction.origin) && (!transaction.origin || !_this.trackedOrigins.has(transaction.origin.constructor))) {
                    return;
                }
                var undoing = _this.undoing;
                var redoing = _this.redoing;
                var stack = undoing ? _this.redoStack : _this.undoStack;
                if (undoing) {
                    _this.stopCapturing();
                }
                else if (!redoing) {
                    _this.clear(false, true);
                }
                var insertions = new DeleteSet();
                transaction.afterState.forEach(function (endClock, client) {
                    var startClock = transaction.beforeState.get(client) || 0;
                    var len = endClock - startClock;
                    if (len > 0) {
                        addToDeleteSet(insertions, client, startClock, len);
                    }
                });
                var now = getUnixTime();
                var didAdd = false;
                if (_this.lastChange > 0 && now - _this.lastChange < _this.captureTimeout && stack.length > 0 && !undoing && !redoing) {
                    var lastOp = stack[stack.length - 1];
                    lastOp.deletions = mergeDeleteSets([lastOp.deletions, transaction.deleteSet]);
                    lastOp.insertions = mergeDeleteSets([lastOp.insertions, insertions]);
                }
                else {
                    stack.push(new StackItem(transaction.deleteSet, insertions));
                    didAdd = true;
                }
                if (!undoing && !redoing) {
                    _this.lastChange = now;
                }
                iterateDeletedStructs(transaction, transaction.deleteSet, function (item) {
                    if (item instanceof Item && _this.scope.some(function (type) { return type === transaction.doc || isParentOf(type, item); })) {
                        keepItem(item, true);
                    }
                });
                var changeEvent = [{ stackItem: stack[stack.length - 1], origin: transaction.origin, type: undoing ? "redo" : "undo", changedParentTypes: transaction.changedParentTypes }, _this];
                if (didAdd) {
                    _this.emit("stack-item-added", changeEvent);
                }
                else {
                    _this.emit("stack-item-updated", changeEvent);
                }
            };
            _this.destroy = _this.destroy.bind(_this);
            _this.doc.on("afterTransaction", _this.afterTransactionHandler);
            _this.doc.on("destroy", _this.destroy);
            return _this;
        }
        UndoManager.prototype.addToScope = function (ytypes) {
            var _this = this;
            var tmpSet = new Set(this.scope);
            ytypes = isArray(ytypes) ? ytypes : [ytypes];
            ytypes.forEach(function (ytype) {
                if (!tmpSet.has(ytype)) {
                    tmpSet.add(ytype);
                    if (ytype instanceof AbstractType ? ytype.doc !== _this.doc : ytype !== _this.doc)
                        warn("[yjs#509] Not same Y.Doc");
                    _this.scope.push(ytype);
                }
            });
        };
        UndoManager.prototype.addTrackedOrigin = function (origin) {
            this.trackedOrigins.add(origin);
        };
        UndoManager.prototype.removeTrackedOrigin = function (origin) {
            this.trackedOrigins.delete(origin);
        };
        UndoManager.prototype.clear = function (clearUndoStack, clearRedoStack) {
            var _this = this;
            if (clearUndoStack === void 0) { clearUndoStack = true; }
            if (clearRedoStack === void 0) { clearRedoStack = true; }
            if (clearUndoStack && this.canUndo() || clearRedoStack && this.canRedo()) {
                this.doc.transact(function (tr) {
                    if (clearUndoStack) {
                        _this.undoStack.forEach(function (item) { return clearUndoManagerStackItem(tr, _this, item); });
                        _this.undoStack = [];
                    }
                    if (clearRedoStack) {
                        _this.redoStack.forEach(function (item) { return clearUndoManagerStackItem(tr, _this, item); });
                        _this.redoStack = [];
                    }
                    _this.emit("stack-cleared", [{ undoStackCleared: clearUndoStack, redoStackCleared: clearRedoStack }]);
                });
            }
        };
        UndoManager.prototype.stopCapturing = function () {
            this.lastChange = 0;
        };
        UndoManager.prototype.undo = function () {
            this.undoing = true;
            var res;
            try {
                res = popStackItem(this, this.undoStack, "undo");
            }
            finally {
                this.undoing = false;
            }
            return res;
        };
        UndoManager.prototype.redo = function () {
            this.redoing = true;
            var res;
            try {
                res = popStackItem(this, this.redoStack, "redo");
            }
            finally {
                this.redoing = false;
            }
            return res;
        };
        UndoManager.prototype.canUndo = function () {
            return this.undoStack.length > 0;
        };
        UndoManager.prototype.canRedo = function () {
            return this.redoStack.length > 0;
        };
        UndoManager.prototype.destroy = function () {
            this.trackedOrigins.delete(this);
            this.doc.off("afterTransaction", this.afterTransactionHandler);
            this.doc.off("destroy", this.destroy);
            _super.prototype.destroy.call(this);
        };
        return UndoManager;
    }(ObservableV2));
    function lazyStructReaderGenerator(decoder) {
        var numOfStateUpdates, i, numberOfStructs, client, clock, i2, info, len, cantCopyParentInfo, struct, len;
        return __generator(this, function (_l) {
            switch (_l.label) {
                case 0:
                    numOfStateUpdates = readVarUint(decoder.restDecoder);
                    i = 0;
                    _l.label = 1;
                case 1:
                    if (!(i < numOfStateUpdates)) return [3, 10];
                    numberOfStructs = readVarUint(decoder.restDecoder);
                    client = decoder.readClient();
                    clock = readVarUint(decoder.restDecoder);
                    i2 = 0;
                    _l.label = 2;
                case 2:
                    if (!(i2 < numberOfStructs)) return [3, 9];
                    info = decoder.readInfo();
                    if (!(info === 10)) return [3, 4];
                    len = readVarUint(decoder.restDecoder);
                    return [4, new Skip(createID(client, clock), len)];
                case 3:
                    _l.sent();
                    clock += len;
                    return [3, 8];
                case 4:
                    if (!((BITS5 & info) !== 0)) return [3, 6];
                    cantCopyParentInfo = (info & (BIT7 | BIT8)) === 0;
                    struct = new Item(createID(client, clock), null, (info & BIT8) === BIT8 ? decoder.readLeftID() : null, null, (info & BIT7) === BIT7 ? decoder.readRightID() : null, cantCopyParentInfo ? decoder.readParentInfo() ? decoder.readString() : decoder.readLeftID() : null, cantCopyParentInfo && (info & BIT6) === BIT6 ? decoder.readString() : null, readItemContent(decoder, info));
                    return [4, struct];
                case 5:
                    _l.sent();
                    clock += struct.length;
                    return [3, 8];
                case 6:
                    len = decoder.readLen();
                    return [4, new GC(createID(client, clock), len)];
                case 7:
                    _l.sent();
                    clock += len;
                    _l.label = 8;
                case 8:
                    i2++;
                    return [3, 2];
                case 9:
                    i++;
                    return [3, 1];
                case 10: return [2];
            }
        });
    }
    var LazyStructReader = (function () {
        function LazyStructReader(decoder, filterSkips) {
            this.gen = lazyStructReaderGenerator(decoder);
            this.curr = null;
            this.done = false;
            this.filterSkips = filterSkips;
            this.next();
        }
        LazyStructReader.prototype.next = function () {
            do {
                this.curr = this.gen.next().value || null;
            } while (this.filterSkips && this.curr !== null && this.curr.constructor === Skip);
            return this.curr;
        };
        return LazyStructReader;
    }());
    var LazyStructWriter = (function () {
        function LazyStructWriter(encoder) {
            this.currClient = 0;
            this.startClock = 0;
            this.written = 0;
            this.encoder = encoder;
            this.clientStructs = [];
        }
        return LazyStructWriter;
    }());
    var mergeUpdates = function (updates) { return mergeUpdatesV2(updates, UpdateDecoderV1, UpdateEncoderV1); };
    var sliceStruct = function (left, diff) {
        if (left.constructor === GC) {
            var _l = left.id, client = _l.client, clock = _l.clock;
            return new GC(createID(client, clock + diff), left.length - diff);
        }
        else if (left.constructor === Skip) {
            var _m = left.id, client = _m.client, clock = _m.clock;
            return new Skip(createID(client, clock + diff), left.length - diff);
        }
        else {
            var leftItem = (left);
            var _p = leftItem.id, client = _p.client, clock = _p.clock;
            return new Item(createID(client, clock + diff), null, createID(client, clock + diff - 1), null, leftItem.rightOrigin, leftItem.parent, leftItem.parentSub, leftItem.content.splice(diff));
        }
    };
    var mergeUpdatesV2 = function (updates, YDecoder, YEncoder) {
        if (YDecoder === void 0) { YDecoder = UpdateDecoderV2; }
        if (YEncoder === void 0) { YEncoder = UpdateEncoderV2; }
        if (updates.length === 1) {
            return updates[0];
        }
        var updateDecoders = updates.map(function (update) { return new YDecoder(createDecoder(update)); });
        var lazyStructDecoders = updateDecoders.map(function (decoder) { return new LazyStructReader(decoder, true); });
        var currWrite = null;
        var updateEncoder = new YEncoder();
        var lazyStructEncoder = new LazyStructWriter(updateEncoder);
        while (true) {
            lazyStructDecoders = lazyStructDecoders.filter(function (dec) { return dec.curr !== null; });
            lazyStructDecoders.sort(function (dec1, dec2) {
                if (dec1.curr.id.client === dec2.curr.id.client) {
                    var clockDiff = dec1.curr.id.clock - dec2.curr.id.clock;
                    if (clockDiff === 0) {
                        return dec1.curr.constructor === dec2.curr.constructor ? 0 : dec1.curr.constructor === Skip ? 1 : -1;
                    }
                    else {
                        return clockDiff;
                    }
                }
                else {
                    return dec2.curr.id.client - dec1.curr.id.client;
                }
            });
            if (lazyStructDecoders.length === 0) {
                break;
            }
            var currDecoder = lazyStructDecoders[0];
            var firstClient = (currDecoder.curr.id.client);
            if (currWrite !== null) {
                var curr = (currDecoder.curr);
                var iterated = false;
                while (curr !== null && curr.id.clock + curr.length <= currWrite.struct.id.clock + currWrite.struct.length && curr.id.client >= currWrite.struct.id.client) {
                    curr = currDecoder.next();
                    iterated = true;
                }
                if (curr === null ||
                    curr.id.client !== firstClient ||
                    iterated && curr.id.clock > currWrite.struct.id.clock + currWrite.struct.length) {
                    continue;
                }
                if (firstClient !== currWrite.struct.id.client) {
                    writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
                    currWrite = { struct: curr, offset: 0 };
                    currDecoder.next();
                }
                else {
                    if (currWrite.struct.id.clock + currWrite.struct.length < curr.id.clock) {
                        if (currWrite.struct.constructor === Skip) {
                            currWrite.struct.length = curr.id.clock + curr.length - currWrite.struct.id.clock;
                        }
                        else {
                            writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
                            var diff = curr.id.clock - currWrite.struct.id.clock - currWrite.struct.length;
                            var struct = new Skip(createID(firstClient, currWrite.struct.id.clock + currWrite.struct.length), diff);
                            currWrite = { struct: struct, offset: 0 };
                        }
                    }
                    else {
                        var diff = currWrite.struct.id.clock + currWrite.struct.length - curr.id.clock;
                        if (diff > 0) {
                            if (currWrite.struct.constructor === Skip) {
                                currWrite.struct.length -= diff;
                            }
                            else {
                                curr = sliceStruct(curr, diff);
                            }
                        }
                        if (!currWrite.struct.mergeWith(curr)) {
                            writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
                            currWrite = { struct: curr, offset: 0 };
                            currDecoder.next();
                        }
                    }
                }
            }
            else {
                currWrite = { struct: (currDecoder.curr), offset: 0 };
                currDecoder.next();
            }
            for (var next = currDecoder.curr; next !== null && next.id.client === firstClient && next.id.clock === currWrite.struct.id.clock + currWrite.struct.length && next.constructor !== Skip; next = currDecoder.next()) {
                writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
                currWrite = { struct: next, offset: 0 };
            }
        }
        if (currWrite !== null) {
            writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
            currWrite = null;
        }
        finishLazyStructWriting(lazyStructEncoder);
        var dss = updateDecoders.map(function (decoder) { return readDeleteSet(decoder); });
        var ds = mergeDeleteSets(dss);
        writeDeleteSet(updateEncoder, ds);
        return updateEncoder.toUint8Array();
    };
    var diffUpdateV2 = function (update, sv, YDecoder, YEncoder) {
        if (YDecoder === void 0) { YDecoder = UpdateDecoderV2; }
        if (YEncoder === void 0) { YEncoder = UpdateEncoderV2; }
        var state = decodeStateVector(sv);
        var encoder = new YEncoder();
        var lazyStructWriter = new LazyStructWriter(encoder);
        var decoder = new YDecoder(createDecoder(update));
        var reader = new LazyStructReader(decoder, false);
        while (reader.curr) {
            var curr = reader.curr;
            var currClient = curr.id.client;
            var svClock = state.get(currClient) || 0;
            if (reader.curr.constructor === Skip) {
                reader.next();
                continue;
            }
            if (curr.id.clock + curr.length > svClock) {
                writeStructToLazyStructWriter(lazyStructWriter, curr, max(svClock - curr.id.clock, 0));
                reader.next();
                while (reader.curr && reader.curr.id.client === currClient) {
                    writeStructToLazyStructWriter(lazyStructWriter, reader.curr, 0);
                    reader.next();
                }
            }
            else {
                while (reader.curr && reader.curr.id.client === currClient && reader.curr.id.clock + reader.curr.length <= svClock) {
                    reader.next();
                }
            }
        }
        finishLazyStructWriting(lazyStructWriter);
        var ds = readDeleteSet(decoder);
        writeDeleteSet(encoder, ds);
        return encoder.toUint8Array();
    };
    var flushLazyStructWriter = function (lazyWriter) {
        if (lazyWriter.written > 0) {
            lazyWriter.clientStructs.push({ written: lazyWriter.written, restEncoder: toUint8Array(lazyWriter.encoder.restEncoder) });
            lazyWriter.encoder.restEncoder = createEncoder();
            lazyWriter.written = 0;
        }
    };
    var writeStructToLazyStructWriter = function (lazyWriter, struct, offset) {
        if (lazyWriter.written > 0 && lazyWriter.currClient !== struct.id.client) {
            flushLazyStructWriter(lazyWriter);
        }
        if (lazyWriter.written === 0) {
            lazyWriter.currClient = struct.id.client;
            lazyWriter.encoder.writeClient(struct.id.client);
            writeVarUint(lazyWriter.encoder.restEncoder, struct.id.clock + offset);
        }
        struct.write(lazyWriter.encoder, offset);
        lazyWriter.written++;
    };
    var finishLazyStructWriting = function (lazyWriter) {
        flushLazyStructWriter(lazyWriter);
        var restEncoder = lazyWriter.encoder.restEncoder;
        writeVarUint(restEncoder, lazyWriter.clientStructs.length);
        for (var i = 0; i < lazyWriter.clientStructs.length; i++) {
            var partStructs = lazyWriter.clientStructs[i];
            writeVarUint(restEncoder, partStructs.written);
            writeUint8Array(restEncoder, partStructs.restEncoder);
        }
    };
    var convertUpdateFormat = function (update, blockTransformer, YDecoder, YEncoder) {
        var updateDecoder = new YDecoder(createDecoder(update));
        var lazyDecoder = new LazyStructReader(updateDecoder, false);
        var updateEncoder = new YEncoder();
        var lazyWriter = new LazyStructWriter(updateEncoder);
        for (var curr = lazyDecoder.curr; curr !== null; curr = lazyDecoder.next()) {
            writeStructToLazyStructWriter(lazyWriter, blockTransformer(curr), 0);
        }
        finishLazyStructWriting(lazyWriter);
        var ds = readDeleteSet(updateDecoder);
        writeDeleteSet(updateEncoder, ds);
        return updateEncoder.toUint8Array();
    };
    var convertUpdateFormatV2ToV1 = function (update) { return convertUpdateFormat(update, id, UpdateDecoderV2, UpdateEncoderV1); };
    var errorComputeChanges = "You must not compute changes after the event-handler fired.";
    var YEvent = (function () {
        function YEvent(target, transaction) {
            this.target = target;
            this.currentTarget = target;
            this.transaction = transaction;
            this._changes = null;
            this._keys = null;
            this._delta = null;
            this._path = null;
        }
        Object.defineProperty(YEvent.prototype, "path", {
            get: function () {
                return this._path || (this._path = getPathTo(this.currentTarget, this.target));
            },
            enumerable: false,
            configurable: true
        });
        YEvent.prototype.deletes = function (struct) {
            return isDeleted(this.transaction.deleteSet, struct.id);
        };
        Object.defineProperty(YEvent.prototype, "keys", {
            get: function () {
                var _this = this;
                if (this._keys === null) {
                    if (this.transaction.doc._transactionCleanups.length === 0) {
                        throw create3(errorComputeChanges);
                    }
                    var keys2_1 = new Map();
                    var target_1 = this.target;
                    var changed = (this.transaction.changed.get(target_1));
                    changed.forEach(function (key) {
                        if (key !== null) {
                            var item = (target_1._map.get(key));
                            var action = void 0;
                            var oldValue = void 0;
                            if (_this.adds(item)) {
                                var prev = item.left;
                                while (prev !== null && _this.adds(prev)) {
                                    prev = prev.left;
                                }
                                if (_this.deletes(item)) {
                                    if (prev !== null && _this.deletes(prev)) {
                                        action = "delete";
                                        oldValue = last(prev.content.getContent());
                                    }
                                    else {
                                        return;
                                    }
                                }
                                else {
                                    if (prev !== null && _this.deletes(prev)) {
                                        action = "update";
                                        oldValue = last(prev.content.getContent());
                                    }
                                    else {
                                        action = "add";
                                        oldValue = void 0;
                                    }
                                }
                            }
                            else {
                                if (_this.deletes(item)) {
                                    action = "delete";
                                    oldValue = last(item.content.getContent());
                                }
                                else {
                                    return;
                                }
                            }
                            keys2_1.set(key, { action: action, oldValue: oldValue });
                        }
                    });
                    this._keys = keys2_1;
                }
                return this._keys;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(YEvent.prototype, "delta", {
            get: function () {
                return this.changes.delta;
            },
            enumerable: false,
            configurable: true
        });
        YEvent.prototype.adds = function (struct) {
            return struct.id.clock >= (this.transaction.beforeState.get(struct.id.client) || 0);
        };
        Object.defineProperty(YEvent.prototype, "changes", {
            get: function () {
                var changes = this._changes;
                if (changes === null) {
                    if (this.transaction.doc._transactionCleanups.length === 0) {
                        throw create3(errorComputeChanges);
                    }
                    var target = this.target;
                    var added = create2();
                    var deleted = create2();
                    var delta_1 = [];
                    changes = {
                        added: added,
                        deleted: deleted,
                        delta: delta_1,
                        keys: this.keys
                    };
                    var changed = (this.transaction.changed.get(target));
                    if (changed.has(null)) {
                        var lastOp_1 = null;
                        var packOp = function () {
                            if (lastOp_1) {
                                delta_1.push(lastOp_1);
                            }
                        };
                        for (var item = target._start; item !== null; item = item.right) {
                            if (item.deleted) {
                                if (this.deletes(item) && !this.adds(item)) {
                                    if (lastOp_1 === null || lastOp_1.delete === void 0) {
                                        packOp();
                                        lastOp_1 = { delete: 0 };
                                    }
                                    lastOp_1.delete += item.length;
                                    deleted.add(item);
                                }
                            }
                            else {
                                if (this.adds(item)) {
                                    if (lastOp_1 === null || lastOp_1.insert === void 0) {
                                        packOp();
                                        lastOp_1 = { insert: [] };
                                    }
                                    lastOp_1.insert = lastOp_1.insert.concat(item.content.getContent());
                                    added.add(item);
                                }
                                else {
                                    if (lastOp_1 === null || lastOp_1.retain === void 0) {
                                        packOp();
                                        lastOp_1 = { retain: 0 };
                                    }
                                    lastOp_1.retain += item.length;
                                }
                            }
                        }
                        if (lastOp_1 !== null && lastOp_1.retain === void 0) {
                            packOp();
                        }
                    }
                    this._changes = changes;
                }
                return (changes);
            },
            enumerable: false,
            configurable: true
        });
        return YEvent;
    }());
    var getPathTo = function (parent, child) {
        var path = [];
        while (child._item !== null && child !== parent) {
            if (child._item.parentSub !== null) {
                path.unshift(child._item.parentSub);
            }
            else {
                var i = 0;
                var c = (child._item.parent._start);
                while (c !== child._item && c !== null) {
                    if (!c.deleted && c.countable) {
                        i += c.length;
                    }
                    c = c.right;
                }
                path.unshift(i);
            }
            child =
                child._item.parent;
        }
        return path;
    };
    var warnPrematureAccess = function () {
        warn("Invalid access: Add Yjs type to a document before reading data.");
    };
    var maxSearchMarker = 80;
    var globalSearchMarkerTimestamp = 0;
    var ArraySearchMarker = (function () {
        function ArraySearchMarker(p, index) {
            p.marker = true;
            this.p = p;
            this.index = index;
            this.timestamp = globalSearchMarkerTimestamp++;
        }
        return ArraySearchMarker;
    }());
    var refreshMarkerTimestamp = function (marker) {
        marker.timestamp = globalSearchMarkerTimestamp++;
    };
    var overwriteMarker = function (marker, p, index) {
        marker.p.marker = false;
        marker.p = p;
        p.marker = true;
        marker.index = index;
        marker.timestamp = globalSearchMarkerTimestamp++;
    };
    var markPosition = function (searchMarker, p, index) {
        if (searchMarker.length >= maxSearchMarker) {
            var marker = searchMarker.reduce(function (a, b) { return a.timestamp < b.timestamp ? a : b; });
            overwriteMarker(marker, p, index);
            return marker;
        }
        else {
            var pm = new ArraySearchMarker(p, index);
            searchMarker.push(pm);
            return pm;
        }
    };
    var findMarker = function (yarray, index) {
        if (yarray._start === null || index === 0 || yarray._searchMarker === null) {
            return null;
        }
        var marker = yarray._searchMarker.length === 0 ? null : yarray._searchMarker.reduce(function (a, b) { return abs(index - a.index) < abs(index - b.index) ? a : b; });
        var p = yarray._start;
        var pindex = 0;
        if (marker !== null) {
            p = marker.p;
            pindex = marker.index;
            refreshMarkerTimestamp(marker);
        }
        while (p.right !== null && pindex < index) {
            if (!p.deleted && p.countable) {
                if (index < pindex + p.length) {
                    break;
                }
                pindex += p.length;
            }
            p = p.right;
        }
        while (p.left !== null && pindex > index) {
            p = p.left;
            if (!p.deleted && p.countable) {
                pindex -= p.length;
            }
        }
        while (p.left !== null && p.left.id.client === p.id.client && p.left.id.clock + p.left.length === p.id.clock) {
            p = p.left;
            if (!p.deleted && p.countable) {
                pindex -= p.length;
            }
        }
        if (marker !== null && abs(marker.index - pindex) <
            p.parent.length / maxSearchMarker) {
            overwriteMarker(marker, p, pindex);
            return marker;
        }
        else {
            return markPosition(yarray._searchMarker, p, pindex);
        }
    };
    var updateMarkerChanges = function (searchMarker, index, len) {
        for (var i = searchMarker.length - 1; i >= 0; i--) {
            var m = searchMarker[i];
            if (len > 0) {
                var p = m.p;
                p.marker = false;
                while (p && (p.deleted || !p.countable)) {
                    p = p.left;
                    if (p && !p.deleted && p.countable) {
                        m.index -= p.length;
                    }
                }
                if (p === null || p.marker === true) {
                    searchMarker.splice(i, 1);
                    continue;
                }
                m.p = p;
                p.marker = true;
            }
            if (index < m.index || len > 0 && index === m.index) {
                m.index = max(index, m.index + len);
            }
        }
    };
    var callTypeObservers = function (type, transaction, event2) {
        var changedType = type;
        var changedParentTypes = transaction.changedParentTypes;
        while (true) {
            setIfUndefined(changedParentTypes, type, function () { return []; }).push(event2);
            if (type._item === null) {
                break;
            }
            type =
                type._item.parent;
        }
        callEventHandlerListeners(changedType._eH, event2, transaction);
    };
    var AbstractType = (function () {
        function AbstractType() {
            this._item = null;
            this._map = new Map();
            this._start = null;
            this.doc = null;
            this._length = 0;
            this._eH = createEventHandler();
            this._dEH = createEventHandler();
            this._searchMarker = null;
        }
        Object.defineProperty(AbstractType.prototype, "parent", {
            get: function () {
                return this._item ? (this._item.parent) : null;
            },
            enumerable: false,
            configurable: true
        });
        AbstractType.prototype._integrate = function (y, item) {
            this.doc = y;
            this._item = item;
        };
        AbstractType.prototype._copy = function () {
            throw methodUnimplemented();
        };
        AbstractType.prototype.clone = function () {
            throw methodUnimplemented();
        };
        AbstractType.prototype._write = function (_encoder) {
        };
        Object.defineProperty(AbstractType.prototype, "_first", {
            get: function () {
                var n = this._start;
                while (n !== null && n.deleted) {
                    n = n.right;
                }
                return n;
            },
            enumerable: false,
            configurable: true
        });
        AbstractType.prototype._callObserver = function (transaction, _parentSubs) {
            if (!transaction.local && this._searchMarker) {
                this._searchMarker.length = 0;
            }
        };
        AbstractType.prototype.observe = function (f) {
            addEventHandlerListener(this._eH, f);
        };
        AbstractType.prototype.observeDeep = function (f) {
            addEventHandlerListener(this._dEH, f);
        };
        AbstractType.prototype.unobserve = function (f) {
            removeEventHandlerListener(this._eH, f);
        };
        AbstractType.prototype.unobserveDeep = function (f) {
            removeEventHandlerListener(this._dEH, f);
        };
        AbstractType.prototype.toJSON = function () {
        };
        return AbstractType;
    }());
    var typeListSlice = function (type, start2, end) {
        var _a;
        (_a = type.doc) != null ? _a : warnPrematureAccess();
        if (start2 < 0) {
            start2 = type._length + start2;
        }
        if (end < 0) {
            end = type._length + end;
        }
        var len = end - start2;
        var cs = [];
        var n = type._start;
        while (n !== null && len > 0) {
            if (n.countable && !n.deleted) {
                var c = n.content.getContent();
                if (c.length <= start2) {
                    start2 -= c.length;
                }
                else {
                    for (var i = start2; i < c.length && len > 0; i++) {
                        cs.push(c[i]);
                        len--;
                    }
                    start2 = 0;
                }
            }
            n = n.right;
        }
        return cs;
    };
    var typeListToArray = function (type) {
        var _a;
        (_a = type.doc) != null ? _a : warnPrematureAccess();
        var cs = [];
        var n = type._start;
        while (n !== null) {
            if (n.countable && !n.deleted) {
                var c = n.content.getContent();
                for (var i = 0; i < c.length; i++) {
                    cs.push(c[i]);
                }
            }
            n = n.right;
        }
        return cs;
    };
    var typeListForEach = function (type, f) {
        var _a;
        var index = 0;
        var n = type._start;
        (_a = type.doc) != null ? _a : warnPrematureAccess();
        while (n !== null) {
            if (n.countable && !n.deleted) {
                var c = n.content.getContent();
                for (var i = 0; i < c.length; i++) {
                    f(c[i], index++, type);
                }
            }
            n = n.right;
        }
    };
    var typeListMap = function (type, f) {
        var result = [];
        typeListForEach(type, function (c, i) {
            result.push(f(c, i, type));
        });
        return result;
    };
    var typeListCreateIterator = function (type) {
        var _l;
        var n = type._start;
        var currentContent = null;
        var currentContentIndex = 0;
        return _l = {},
            _l[Symbol.iterator] = function () {
                return this;
            },
            _l.next = function () {
                if (currentContent === null) {
                    while (n !== null && n.deleted) {
                        n = n.right;
                    }
                    if (n === null) {
                        return {
                            done: true,
                            value: void 0
                        };
                    }
                    currentContent = n.content.getContent();
                    currentContentIndex = 0;
                    n = n.right;
                }
                var value = currentContent[currentContentIndex++];
                if (currentContent.length <= currentContentIndex) {
                    currentContent = null;
                }
                return {
                    done: false,
                    value: value
                };
            },
            _l;
    };
    var typeListGet = function (type, index) {
        var _a;
        (_a = type.doc) != null ? _a : warnPrematureAccess();
        var marker = findMarker(type, index);
        var n = type._start;
        if (marker !== null) {
            n = marker.p;
            index -= marker.index;
        }
        for (; n !== null; n = n.right) {
            if (!n.deleted && n.countable) {
                if (index < n.length) {
                    return n.content.getContent()[index];
                }
                index -= n.length;
            }
        }
    };
    var typeListInsertGenericsAfter = function (transaction, parent, referenceItem, content) {
        var left = referenceItem;
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        var store = doc2.store;
        var right = referenceItem === null ? parent._start : referenceItem.right;
        var jsonContent = [];
        var packJsonContent = function () {
            if (jsonContent.length > 0) {
                left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentAny(jsonContent));
                left.integrate(transaction, 0);
                jsonContent = [];
            }
        };
        content.forEach(function (c) {
            if (c === null) {
                jsonContent.push(c);
            }
            else {
                switch (c.constructor) {
                    case Number:
                    case Object:
                    case Boolean:
                    case Array:
                    case String:
                        jsonContent.push(c);
                        break;
                    default:
                        packJsonContent();
                        switch (c.constructor) {
                            case Uint8Array:
                            case ArrayBuffer:
                                left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentBinary(new Uint8Array(c)));
                                left.integrate(transaction, 0);
                                break;
                            case Doc:
                                left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentDoc(c));
                                left.integrate(transaction, 0);
                                break;
                            default:
                                if (c instanceof AbstractType) {
                                    left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentType(c));
                                    left.integrate(transaction, 0);
                                }
                                else {
                                    throw new Error("Unexpected content type in insert operation");
                                }
                        }
                }
            }
        });
        packJsonContent();
    };
    var lengthExceeded = function () { return create3("Length exceeded!"); };
    var typeListInsertGenerics = function (transaction, parent, index, content) {
        if (index > parent._length) {
            throw lengthExceeded();
        }
        if (index === 0) {
            if (parent._searchMarker) {
                updateMarkerChanges(parent._searchMarker, index, content.length);
            }
            return typeListInsertGenericsAfter(transaction, parent, null, content);
        }
        var startIndex = index;
        var marker = findMarker(parent, index);
        var n = parent._start;
        if (marker !== null) {
            n = marker.p;
            index -= marker.index;
            if (index === 0) {
                n = n.prev;
                index += n && n.countable && !n.deleted ? n.length : 0;
            }
        }
        for (; n !== null; n = n.right) {
            if (!n.deleted && n.countable) {
                if (index <= n.length) {
                    if (index < n.length) {
                        getItemCleanStart(transaction, createID(n.id.client, n.id.clock + index));
                    }
                    break;
                }
                index -= n.length;
            }
        }
        if (parent._searchMarker) {
            updateMarkerChanges(parent._searchMarker, startIndex, content.length);
        }
        return typeListInsertGenericsAfter(transaction, parent, n, content);
    };
    var typeListPushGenerics = function (transaction, parent, content) {
        var marker = (parent._searchMarker || []).reduce(function (maxMarker, currMarker) { return currMarker.index > maxMarker.index ? currMarker : maxMarker; }, { index: 0, p: parent._start });
        var n = marker.p;
        if (n) {
            while (n.right) {
                n = n.right;
            }
        }
        return typeListInsertGenericsAfter(transaction, parent, n, content);
    };
    var typeListDelete = function (transaction, parent, index, length2) {
        if (length2 === 0) {
            return;
        }
        var startIndex = index;
        var startLength = length2;
        var marker = findMarker(parent, index);
        var n = parent._start;
        if (marker !== null) {
            n = marker.p;
            index -= marker.index;
        }
        for (; n !== null && index > 0; n = n.right) {
            if (!n.deleted && n.countable) {
                if (index < n.length) {
                    getItemCleanStart(transaction, createID(n.id.client, n.id.clock + index));
                }
                index -= n.length;
            }
        }
        while (length2 > 0 && n !== null) {
            if (!n.deleted) {
                if (length2 < n.length) {
                    getItemCleanStart(transaction, createID(n.id.client, n.id.clock + length2));
                }
                n.delete(transaction);
                length2 -= n.length;
            }
            n = n.right;
        }
        if (length2 > 0) {
            throw lengthExceeded();
        }
        if (parent._searchMarker) {
            updateMarkerChanges(parent._searchMarker, startIndex, -startLength + length2);
        }
    };
    var typeMapDelete = function (transaction, parent, key) {
        var c = parent._map.get(key);
        if (c !== void 0) {
            c.delete(transaction);
        }
    };
    var typeMapSet = function (transaction, parent, key, value) {
        var left = parent._map.get(key) || null;
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        var content;
        if (value == null) {
            content = new ContentAny([value]);
        }
        else {
            switch (value.constructor) {
                case Number:
                case Object:
                case Boolean:
                case Array:
                case String:
                case Date:
                case BigInt:
                    content = new ContentAny([value]);
                    break;
                case Uint8Array:
                    content = new ContentBinary(value);
                    break;
                case Doc:
                    content = new ContentDoc(value);
                    break;
                default:
                    if (value instanceof AbstractType) {
                        content = new ContentType(value);
                    }
                    else {
                        throw new Error("Unexpected content type");
                    }
            }
        }
        new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, null, null, parent, key, content).integrate(transaction, 0);
    };
    var typeMapGet = function (parent, key) {
        var _a;
        (_a = parent.doc) != null ? _a : warnPrematureAccess();
        var val = parent._map.get(key);
        return val !== void 0 && !val.deleted ? val.content.getContent()[val.length - 1] : void 0;
    };
    var typeMapGetAll = function (parent) {
        var _a;
        var res = {};
        (_a = parent.doc) != null ? _a : warnPrematureAccess();
        parent._map.forEach(function (value, key) {
            if (!value.deleted) {
                res[key] = value.content.getContent()[value.length - 1];
            }
        });
        return res;
    };
    var typeMapHas = function (parent, key) {
        var _a;
        (_a = parent.doc) != null ? _a : warnPrematureAccess();
        var val = parent._map.get(key);
        return val !== void 0 && !val.deleted;
    };
    var typeMapGetAllSnapshot = function (parent, snapshot) {
        var res = {};
        parent._map.forEach(function (value, key) {
            var v = value;
            while (v !== null && (!snapshot.sv.has(v.id.client) || v.id.clock >= (snapshot.sv.get(v.id.client) || 0))) {
                v = v.left;
            }
            if (v !== null && isVisible(v, snapshot)) {
                res[key] = v.content.getContent()[v.length - 1];
            }
        });
        return res;
    };
    var createMapIterator = function (type) {
        var _a;
        (_a = type.doc) != null ? _a : warnPrematureAccess();
        return iteratorFilter(type._map.entries(), function (entry) { return !entry[1].deleted; });
    };
    var YArrayEvent = (function (_super) {
        __extends(YArrayEvent, _super);
        function YArrayEvent() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        return YArrayEvent;
    }(YEvent));
    var YArray = (function (_super) {
        __extends(_YArray, _super);
        function _YArray() {
            var _this = _super.call(this) || this;
            _this._prelimContent = [];
            _this._searchMarker = [];
            return _this;
        }
        _YArray.from = function (items) {
            var a = new _YArray();
            a.push(items);
            return a;
        };
        _YArray.prototype._integrate = function (y, item) {
            _super.prototype._integrate.call(this, y, item);
            this.insert(0, this._prelimContent);
            this._prelimContent = null;
        };
        _YArray.prototype._copy = function () {
            return new _YArray();
        };
        _YArray.prototype.clone = function () {
            var arr = new _YArray();
            arr.insert(0, this.toArray().map(function (el) { return el instanceof AbstractType ? (el.clone()) : el; }));
            return arr;
        };
        Object.defineProperty(_YArray.prototype, "length", {
            get: function () {
                var _a;
                (_a = this.doc) != null ? _a : warnPrematureAccess();
                return this._length;
            },
            enumerable: false,
            configurable: true
        });
        _YArray.prototype._callObserver = function (transaction, parentSubs) {
            _super.prototype._callObserver.call(this, transaction, parentSubs);
            callTypeObservers(this, transaction, new YArrayEvent(this, transaction));
        };
        _YArray.prototype.insert = function (index, content) {
            var _l;
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeListInsertGenerics(transaction, _this, index, content);
                });
            }
            else {
                (_l = this._prelimContent).splice.apply(_l, __spreadArray([index, 0], __read(content), false));
            }
        };
        _YArray.prototype.push = function (content) {
            var _l;
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeListPushGenerics(transaction, _this, content);
                });
            }
            else {
                (_l = this._prelimContent).push.apply(_l, __spreadArray([], __read(content), false));
            }
        };
        _YArray.prototype.unshift = function (content) {
            this.insert(0, content);
        };
        _YArray.prototype.delete = function (index, length2) {
            var _this = this;
            if (length2 === void 0) { length2 = 1; }
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeListDelete(transaction, _this, index, length2);
                });
            }
            else {
                this._prelimContent.splice(index, length2);
            }
        };
        _YArray.prototype.get = function (index) {
            return typeListGet(this, index);
        };
        _YArray.prototype.toArray = function () {
            return typeListToArray(this);
        };
        _YArray.prototype.slice = function (start2, end) {
            if (start2 === void 0) { start2 = 0; }
            if (end === void 0) { end = this.length; }
            return typeListSlice(this, start2, end);
        };
        _YArray.prototype.toJSON = function () {
            return this.map(function (c) { return c instanceof AbstractType ? c.toJSON() : c; });
        };
        _YArray.prototype.map = function (f) {
            return typeListMap(this, f);
        };
        _YArray.prototype.forEach = function (f) {
            typeListForEach(this, f);
        };
        _YArray.prototype[Symbol.iterator] = function () {
            return typeListCreateIterator(this);
        };
        _YArray.prototype._write = function (encoder) {
            encoder.writeTypeRef(YArrayRefID);
        };
        return _YArray;
    }(AbstractType));
    var readYArray = function (_decoder) { return new YArray(); };
    var YMapEvent = (function (_super) {
        __extends(YMapEvent, _super);
        function YMapEvent(ymap, transaction, subs) {
            var _this = _super.call(this, ymap, transaction) || this;
            _this.keysChanged = subs;
            return _this;
        }
        return YMapEvent;
    }(YEvent));
    var YMap = (function (_super) {
        __extends(_YMap, _super);
        function _YMap(entries) {
            var _this = _super.call(this) || this;
            _this._prelimContent = null;
            if (entries === void 0) {
                _this._prelimContent = new Map();
            }
            else {
                _this._prelimContent = new Map(entries);
            }
            return _this;
        }
        _YMap.prototype._integrate = function (y, item) {
            var _this = this;
            _super.prototype._integrate.call(this, y, item);
            this._prelimContent.forEach(function (value, key) {
                _this.set(key, value);
            });
            this._prelimContent = null;
        };
        _YMap.prototype._copy = function () {
            return new _YMap();
        };
        _YMap.prototype.clone = function () {
            var map2 = new _YMap();
            this.forEach(function (value, key) {
                map2.set(key, value instanceof AbstractType ? (value.clone()) : value);
            });
            return map2;
        };
        _YMap.prototype._callObserver = function (transaction, parentSubs) {
            callTypeObservers(this, transaction, new YMapEvent(this, transaction, parentSubs));
        };
        _YMap.prototype.toJSON = function () {
            var _a;
            (_a = this.doc) != null ? _a : warnPrematureAccess();
            var map2 = {};
            this._map.forEach(function (item, key) {
                if (!item.deleted) {
                    var v = item.content.getContent()[item.length - 1];
                    map2[key] = v instanceof AbstractType ? v.toJSON() : v;
                }
            });
            return map2;
        };
        Object.defineProperty(_YMap.prototype, "size", {
            get: function () {
                return __spreadArray([], __read(createMapIterator(this)), false).length;
            },
            enumerable: false,
            configurable: true
        });
        _YMap.prototype.keys = function () {
            return iteratorMap(createMapIterator(this), function (v) { return v[0]; });
        };
        _YMap.prototype.values = function () {
            return iteratorMap(createMapIterator(this), function (v) { return v[1].content.getContent()[v[1].length - 1]; });
        };
        _YMap.prototype.entries = function () {
            return iteratorMap(createMapIterator(this), function (v) { return ([v[0], v[1].content.getContent()[v[1].length - 1]]); });
        };
        _YMap.prototype.forEach = function (f) {
            var _this = this;
            var _a;
            (_a = this.doc) != null ? _a : warnPrematureAccess();
            this._map.forEach(function (item, key) {
                if (!item.deleted) {
                    f(item.content.getContent()[item.length - 1], key, _this);
                }
            });
        };
        _YMap.prototype[Symbol.iterator] = function () {
            return this.entries();
        };
        _YMap.prototype.delete = function (key) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapDelete(transaction, _this, key);
                });
            }
            else {
                this._prelimContent.delete(key);
            }
        };
        _YMap.prototype.set = function (key, value) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapSet(transaction, _this, key, value);
                });
            }
            else {
                this._prelimContent.set(key, value);
            }
            return value;
        };
        _YMap.prototype.get = function (key) {
            return (typeMapGet(this, key));
        };
        _YMap.prototype.has = function (key) {
            return typeMapHas(this, key);
        };
        _YMap.prototype.clear = function () {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    _this.forEach(function (_value, key, map2) {
                        typeMapDelete(transaction, map2, key);
                    });
                });
            }
            else {
                this._prelimContent.clear();
            }
        };
        _YMap.prototype._write = function (encoder) {
            encoder.writeTypeRef(YMapRefID);
        };
        return _YMap;
    }(AbstractType));
    var readYMap = function (_decoder) { return new YMap(); };
    var equalAttrs = function (a, b) { return a === b || typeof a === "object" && typeof b === "object" && a && b && equalFlat(a, b); };
    var ItemTextListPosition = (function () {
        function ItemTextListPosition(left, right, index, currentAttributes) {
            this.left = left;
            this.right = right;
            this.index = index;
            this.currentAttributes = currentAttributes;
        }
        ItemTextListPosition.prototype.forward = function () {
            if (this.right === null) {
                unexpectedCase();
            }
            switch (this.right.content.constructor) {
                case ContentFormat:
                    if (!this.right.deleted) {
                        updateCurrentAttributes(this.currentAttributes, this.right.content);
                    }
                    break;
                default:
                    if (!this.right.deleted) {
                        this.index += this.right.length;
                    }
                    break;
            }
            this.left = this.right;
            this.right = this.right.right;
        };
        return ItemTextListPosition;
    }());
    var findNextPosition = function (transaction, pos, count) {
        while (pos.right !== null && count > 0) {
            switch (pos.right.content.constructor) {
                case ContentFormat:
                    if (!pos.right.deleted) {
                        updateCurrentAttributes(pos.currentAttributes, pos.right.content);
                    }
                    break;
                default:
                    if (!pos.right.deleted) {
                        if (count < pos.right.length) {
                            getItemCleanStart(transaction, createID(pos.right.id.client, pos.right.id.clock + count));
                        }
                        pos.index += pos.right.length;
                        count -= pos.right.length;
                    }
                    break;
            }
            pos.left = pos.right;
            pos.right = pos.right.right;
        }
        return pos;
    };
    var findPosition = function (transaction, parent, index, useSearchMarker) {
        var currentAttributes = new Map();
        var marker = useSearchMarker ? findMarker(parent, index) : null;
        if (marker) {
            var pos = new ItemTextListPosition(marker.p.left, marker.p, marker.index, currentAttributes);
            return findNextPosition(transaction, pos, index - marker.index);
        }
        else {
            var pos = new ItemTextListPosition(null, parent._start, 0, currentAttributes);
            return findNextPosition(transaction, pos, index);
        }
    };
    var insertNegatedAttributes = function (transaction, parent, currPos, negatedAttributes) {
        while (currPos.right !== null && (currPos.right.deleted === true || currPos.right.content.constructor === ContentFormat && equalAttrs(negatedAttributes.get(currPos.right.content.key), currPos.right.content.value))) {
            if (!currPos.right.deleted) {
                negatedAttributes.delete(currPos.right.content.key);
            }
            currPos.forward();
        }
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        negatedAttributes.forEach(function (val, key) {
            var left = currPos.left;
            var right = currPos.right;
            var nextFormat = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentFormat(key, val));
            nextFormat.integrate(transaction, 0);
            currPos.right = nextFormat;
            currPos.forward();
        });
    };
    var updateCurrentAttributes = function (currentAttributes, format) {
        var key = format.key, value = format.value;
        if (value === null) {
            currentAttributes.delete(key);
        }
        else {
            currentAttributes.set(key, value);
        }
    };
    var minimizeAttributeChanges = function (currPos, attributes) {
        var _a;
        while (true) {
            if (currPos.right === null) {
                break;
            }
            else if (currPos.right.deleted || currPos.right.content.constructor === ContentFormat && equalAttrs((_a = attributes[currPos.right.content.key]) != null ? _a : null, currPos.right.content.value))
                ;
            else {
                break;
            }
            currPos.forward();
        }
    };
    var insertAttributes = function (transaction, parent, currPos, attributes) {
        var _a;
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        var negatedAttributes = new Map();
        for (var key in attributes) {
            var val = attributes[key];
            var currentVal = (_a = currPos.currentAttributes.get(key)) != null ? _a : null;
            if (!equalAttrs(currentVal, val)) {
                negatedAttributes.set(key, currentVal);
                var left = currPos.left, right = currPos.right;
                currPos.right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentFormat(key, val));
                currPos.right.integrate(transaction, 0);
                currPos.forward();
            }
        }
        return negatedAttributes;
    };
    var insertText = function (transaction, parent, currPos, text3, attributes) {
        currPos.currentAttributes.forEach(function (_val, key) {
            if (attributes[key] === void 0) {
                attributes[key] = null;
            }
        });
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        minimizeAttributeChanges(currPos, attributes);
        var negatedAttributes = insertAttributes(transaction, parent, currPos, attributes);
        var content = text3.constructor === String ? new ContentString(text3) : text3 instanceof AbstractType ? new ContentType(text3) : new ContentEmbed(text3);
        var left = currPos.left, right = currPos.right, index = currPos.index;
        if (parent._searchMarker) {
            updateMarkerChanges(parent._searchMarker, currPos.index, content.getLength());
        }
        right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, content);
        right.integrate(transaction, 0);
        currPos.right = right;
        currPos.index = index;
        currPos.forward();
        insertNegatedAttributes(transaction, parent, currPos, negatedAttributes);
    };
    var formatText = function (transaction, parent, currPos, length2, attributes) {
        var doc2 = transaction.doc;
        var ownClientId = doc2.clientID;
        minimizeAttributeChanges(currPos, attributes);
        var negatedAttributes = insertAttributes(transaction, parent, currPos, attributes);
        iterationLoop: while (currPos.right !== null && (length2 > 0 || negatedAttributes.size > 0 && (currPos.right.deleted || currPos.right.content.constructor === ContentFormat))) {
            if (!currPos.right.deleted) {
                switch (currPos.right.content.constructor) {
                    case ContentFormat: {
                        var _l = (currPos.right.content), key = _l.key, value = _l.value;
                        var attr = attributes[key];
                        if (attr !== void 0) {
                            if (equalAttrs(attr, value)) {
                                negatedAttributes.delete(key);
                            }
                            else {
                                if (length2 === 0) {
                                    break iterationLoop;
                                }
                                negatedAttributes.set(key, value);
                            }
                            currPos.right.delete(transaction);
                        }
                        else {
                            currPos.currentAttributes.set(key, value);
                        }
                        break;
                    }
                    default:
                        if (length2 < currPos.right.length) {
                            getItemCleanStart(transaction, createID(currPos.right.id.client, currPos.right.id.clock + length2));
                        }
                        length2 -= currPos.right.length;
                        break;
                }
            }
            currPos.forward();
        }
        if (length2 > 0) {
            var newlines = "";
            for (; length2 > 0; length2--) {
                newlines += "\n";
            }
            currPos.right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), currPos.left, currPos.left && currPos.left.lastId, currPos.right, currPos.right && currPos.right.id, parent, null, new ContentString(newlines));
            currPos.right.integrate(transaction, 0);
            currPos.forward();
        }
        insertNegatedAttributes(transaction, parent, currPos, negatedAttributes);
    };
    var cleanupFormattingGap = function (transaction, start2, curr, startAttributes, currAttributes) {
        var _a, _b;
        var end = start2;
        var endFormats = create();
        while (end && (!end.countable || end.deleted)) {
            if (!end.deleted && end.content.constructor === ContentFormat) {
                var cf = (end.content);
                endFormats.set(cf.key, cf);
            }
            end = end.right;
        }
        var cleanups = 0;
        var reachedCurr = false;
        while (start2 !== end) {
            if (curr === start2) {
                reachedCurr = true;
            }
            if (!start2.deleted) {
                var content = start2.content;
                switch (content.constructor) {
                    case ContentFormat: {
                        var _l = (content), key = _l.key, value = _l.value;
                        var startAttrValue = (_a = startAttributes.get(key)) != null ? _a : null;
                        if (endFormats.get(key) !== content || startAttrValue === value) {
                            start2.delete(transaction);
                            cleanups++;
                            if (!reachedCurr && ((_b = currAttributes.get(key)) != null ? _b : null) === value && startAttrValue !== value) {
                                if (startAttrValue === null) {
                                    currAttributes.delete(key);
                                }
                                else {
                                    currAttributes.set(key, startAttrValue);
                                }
                            }
                        }
                        if (!reachedCurr && !start2.deleted) {
                            updateCurrentAttributes(currAttributes, content);
                        }
                        break;
                    }
                }
            }
            start2 =
                start2.right;
        }
        return cleanups;
    };
    var cleanupContextlessFormattingGap = function (transaction, item) {
        while (item && item.right && (item.right.deleted || !item.right.countable)) {
            item = item.right;
        }
        var attrs = new Set();
        while (item && (item.deleted || !item.countable)) {
            if (!item.deleted && item.content.constructor === ContentFormat) {
                var key = (item.content.key);
                if (attrs.has(key)) {
                    item.delete(transaction);
                }
                else {
                    attrs.add(key);
                }
            }
            item = item.left;
        }
    };
    var cleanupYTextFormatting = function (type) {
        var res = 0;
        transact(type.doc, function (transaction) {
            var start2 = (type._start);
            var end = type._start;
            var startAttributes = create();
            var currentAttributes = copy(startAttributes);
            while (end) {
                if (end.deleted === false) {
                    switch (end.content.constructor) {
                        case ContentFormat:
                            updateCurrentAttributes(currentAttributes, end.content);
                            break;
                        default:
                            res += cleanupFormattingGap(transaction, start2, end, startAttributes, currentAttributes);
                            startAttributes = copy(currentAttributes);
                            start2 = end;
                            break;
                    }
                }
                end = end.right;
            }
        });
        return res;
    };
    var cleanupYTextAfterTransaction = function (transaction) {
        var e_11, _l;
        var needFullCleanup = new Set();
        var doc2 = transaction.doc;
        try {
            for (var _m = __values(transaction.afterState.entries()), _p = _m.next(); !_p.done; _p = _m.next()) {
                var _q = __read(_p.value, 2), client = _q[0], afterClock = _q[1];
                var clock = transaction.beforeState.get(client) || 0;
                if (afterClock === clock) {
                    continue;
                }
                iterateStructs(transaction, doc2.store.clients.get(client), clock, afterClock, function (item) {
                    if (!item.deleted &&
                        item.content.constructor === ContentFormat && item.constructor !== GC) {
                        needFullCleanup.add(item.parent);
                    }
                });
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
            }
            finally { if (e_11) throw e_11.error; }
        }
        transact(doc2, function (t) {
            var e_12, _l;
            iterateDeletedStructs(transaction, transaction.deleteSet, function (item) {
                if (item instanceof GC || !item.parent._hasFormatting || needFullCleanup.has(item.parent)) {
                    return;
                }
                var parent = (item.parent);
                if (item.content.constructor === ContentFormat) {
                    needFullCleanup.add(parent);
                }
                else {
                    cleanupContextlessFormattingGap(t, item);
                }
            });
            try {
                for (var needFullCleanup_1 = __values(needFullCleanup), needFullCleanup_1_1 = needFullCleanup_1.next(); !needFullCleanup_1_1.done; needFullCleanup_1_1 = needFullCleanup_1.next()) {
                    var yText = needFullCleanup_1_1.value;
                    cleanupYTextFormatting(yText);
                }
            }
            catch (e_12_1) { e_12 = { error: e_12_1 }; }
            finally {
                try {
                    if (needFullCleanup_1_1 && !needFullCleanup_1_1.done && (_l = needFullCleanup_1.return)) _l.call(needFullCleanup_1);
                }
                finally { if (e_12) throw e_12.error; }
            }
        });
    };
    var deleteText = function (transaction, currPos, length2) {
        var startLength = length2;
        var startAttrs = copy(currPos.currentAttributes);
        var start2 = currPos.right;
        while (length2 > 0 && currPos.right !== null) {
            if (currPos.right.deleted === false) {
                switch (currPos.right.content.constructor) {
                    case ContentType:
                    case ContentEmbed:
                    case ContentString:
                        if (length2 < currPos.right.length) {
                            getItemCleanStart(transaction, createID(currPos.right.id.client, currPos.right.id.clock + length2));
                        }
                        length2 -= currPos.right.length;
                        currPos.right.delete(transaction);
                        break;
                }
            }
            currPos.forward();
        }
        if (start2) {
            cleanupFormattingGap(transaction, start2, currPos.right, startAttrs, currPos.currentAttributes);
        }
        var parent = ((currPos.left || currPos.right).parent);
        if (parent._searchMarker) {
            updateMarkerChanges(parent._searchMarker, currPos.index, -startLength + length2);
        }
        return currPos;
    };
    var YTextEvent = (function (_super) {
        __extends(YTextEvent, _super);
        function YTextEvent(ytext, transaction, subs) {
            var _this = _super.call(this, ytext, transaction) || this;
            _this.childListChanged = false;
            _this.keysChanged = new Set();
            subs.forEach(function (sub) {
                if (sub === null) {
                    _this.childListChanged = true;
                }
                else {
                    _this.keysChanged.add(sub);
                }
            });
            return _this;
        }
        Object.defineProperty(YTextEvent.prototype, "changes", {
            get: function () {
                if (this._changes === null) {
                    var changes = {
                        keys: this.keys,
                        delta: this.delta,
                        added: new Set(),
                        deleted: new Set()
                    };
                    this._changes = changes;
                }
                return (this._changes);
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(YTextEvent.prototype, "delta", {
            get: function () {
                var _this = this;
                if (this._delta === null) {
                    var y = (this.target.doc);
                    var delta_2 = [];
                    transact(y, function (transaction) {
                        var _a, _b, _c;
                        var currentAttributes = new Map();
                        var oldAttributes = new Map();
                        var item = _this.target._start;
                        var action = null;
                        var attributes = {};
                        var insert = "";
                        var retain = 0;
                        var deleteLen = 0;
                        var addOp = function () {
                            if (action !== null) {
                                var op_1 = null;
                                switch (action) {
                                    case "delete":
                                        if (deleteLen > 0) {
                                            op_1 = { delete: deleteLen };
                                        }
                                        deleteLen = 0;
                                        break;
                                    case "insert":
                                        if (typeof insert === "object" || insert.length > 0) {
                                            op_1 = { insert: insert };
                                            if (currentAttributes.size > 0) {
                                                op_1.attributes = {};
                                                currentAttributes.forEach(function (value, key) {
                                                    if (value !== null) {
                                                        op_1.attributes[key] = value;
                                                    }
                                                });
                                            }
                                        }
                                        insert = "";
                                        break;
                                    case "retain":
                                        if (retain > 0) {
                                            op_1 = { retain: retain };
                                            if (!isEmpty(attributes)) {
                                                op_1.attributes = assign({}, attributes);
                                            }
                                        }
                                        retain = 0;
                                        break;
                                }
                                if (op_1)
                                    delta_2.push(op_1);
                                action = null;
                            }
                        };
                        while (item !== null) {
                            switch (item.content.constructor) {
                                case ContentType:
                                case ContentEmbed:
                                    if (_this.adds(item)) {
                                        if (!_this.deletes(item)) {
                                            addOp();
                                            action = "insert";
                                            insert = item.content.getContent()[0];
                                            addOp();
                                        }
                                    }
                                    else if (_this.deletes(item)) {
                                        if (action !== "delete") {
                                            addOp();
                                            action = "delete";
                                        }
                                        deleteLen += 1;
                                    }
                                    else if (!item.deleted) {
                                        if (action !== "retain") {
                                            addOp();
                                            action = "retain";
                                        }
                                        retain += 1;
                                    }
                                    break;
                                case ContentString:
                                    if (_this.adds(item)) {
                                        if (!_this.deletes(item)) {
                                            if (action !== "insert") {
                                                addOp();
                                                action = "insert";
                                            }
                                            insert +=
                                                item.content.str;
                                        }
                                    }
                                    else if (_this.deletes(item)) {
                                        if (action !== "delete") {
                                            addOp();
                                            action = "delete";
                                        }
                                        deleteLen += item.length;
                                    }
                                    else if (!item.deleted) {
                                        if (action !== "retain") {
                                            addOp();
                                            action = "retain";
                                        }
                                        retain += item.length;
                                    }
                                    break;
                                case ContentFormat: {
                                    var _l = (item.content), key = _l.key, value = _l.value;
                                    if (_this.adds(item)) {
                                        if (!_this.deletes(item)) {
                                            var curVal = (_a = currentAttributes.get(key)) != null ? _a : null;
                                            if (!equalAttrs(curVal, value)) {
                                                if (action === "retain") {
                                                    addOp();
                                                }
                                                if (equalAttrs(value, (_b = oldAttributes.get(key)) != null ? _b : null)) {
                                                    delete attributes[key];
                                                }
                                                else {
                                                    attributes[key] = value;
                                                }
                                            }
                                            else if (value !== null) {
                                                item.delete(transaction);
                                            }
                                        }
                                    }
                                    else if (_this.deletes(item)) {
                                        oldAttributes.set(key, value);
                                        var curVal = (_c = currentAttributes.get(key)) != null ? _c : null;
                                        if (!equalAttrs(curVal, value)) {
                                            if (action === "retain") {
                                                addOp();
                                            }
                                            attributes[key] = curVal;
                                        }
                                    }
                                    else if (!item.deleted) {
                                        oldAttributes.set(key, value);
                                        var attr = attributes[key];
                                        if (attr !== void 0) {
                                            if (!equalAttrs(attr, value)) {
                                                if (action === "retain") {
                                                    addOp();
                                                }
                                                if (value === null) {
                                                    delete attributes[key];
                                                }
                                                else {
                                                    attributes[key] = value;
                                                }
                                            }
                                            else if (attr !== null) {
                                                item.delete(transaction);
                                            }
                                        }
                                    }
                                    if (!item.deleted) {
                                        if (action === "insert") {
                                            addOp();
                                        }
                                        updateCurrentAttributes(currentAttributes, item.content);
                                    }
                                    break;
                                }
                            }
                            item = item.right;
                        }
                        addOp();
                        while (delta_2.length > 0) {
                            var lastOp = delta_2[delta_2.length - 1];
                            if (lastOp.retain !== void 0 && lastOp.attributes === void 0) {
                                delta_2.pop();
                            }
                            else {
                                break;
                            }
                        }
                    });
                    this._delta = delta_2;
                }
                return (this._delta);
            },
            enumerable: false,
            configurable: true
        });
        return YTextEvent;
    }(YEvent));
    var YText = (function (_super) {
        __extends(_YText, _super);
        function _YText(string) {
            var _this = _super.call(this) || this;
            _this._pending = string !== void 0 ? [function () { return _this.insert(0, string); }] : [];
            _this._searchMarker = [];
            _this._hasFormatting = false;
            return _this;
        }
        Object.defineProperty(_YText.prototype, "length", {
            get: function () {
                var _a;
                (_a = this.doc) != null ? _a : warnPrematureAccess();
                return this._length;
            },
            enumerable: false,
            configurable: true
        });
        _YText.prototype._integrate = function (y, item) {
            _super.prototype._integrate.call(this, y, item);
            try {
                this._pending.forEach(function (f) { return f(); });
            }
            catch (e) {
                console.error(e);
            }
            this._pending = null;
        };
        _YText.prototype._copy = function () {
            return new _YText();
        };
        _YText.prototype.clone = function () {
            var text3 = new _YText();
            text3.applyDelta(this.toDelta());
            return text3;
        };
        _YText.prototype._callObserver = function (transaction, parentSubs) {
            _super.prototype._callObserver.call(this, transaction, parentSubs);
            var event2 = new YTextEvent(this, transaction, parentSubs);
            callTypeObservers(this, transaction, event2);
            if (!transaction.local && this._hasFormatting) {
                transaction._needFormattingCleanup = true;
            }
        };
        _YText.prototype.toString = function () {
            var _a;
            (_a = this.doc) != null ? _a : warnPrematureAccess();
            var str2 = "";
            var n = this._start;
            while (n !== null) {
                if (!n.deleted && n.countable && n.content.constructor === ContentString) {
                    str2 +=
                        n.content.str;
                }
                n = n.right;
            }
            return str2;
        };
        _YText.prototype.toJSON = function () {
            return this.toString();
        };
        _YText.prototype.applyDelta = function (delta, _l) {
            var _this = this;
            var _m = _l === void 0 ? {} : _l, _p = _m.sanitize, sanitize = _p === void 0 ? true : _p;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    var currPos = new ItemTextListPosition(null, _this._start, 0, new Map());
                    for (var i = 0; i < delta.length; i++) {
                        var op = delta[i];
                        if (op.insert !== void 0) {
                            var ins = !sanitize && typeof op.insert === "string" && i === delta.length - 1 && currPos.right === null && op.insert.slice(-1) === "\n" ? op.insert.slice(0, -1) : op.insert;
                            if (typeof ins !== "string" || ins.length > 0) {
                                insertText(transaction, _this, currPos, ins, op.attributes || {});
                            }
                        }
                        else if (op.retain !== void 0) {
                            formatText(transaction, _this, currPos, op.retain, op.attributes || {});
                        }
                        else if (op.delete !== void 0) {
                            deleteText(transaction, currPos, op.delete);
                        }
                    }
                });
            }
            else {
                this._pending.push(function () { return _this.applyDelta(delta); });
            }
        };
        _YText.prototype.toDelta = function (snapshot, prevSnapshot, computeYChange) {
            var _a;
            (_a = this.doc) != null ? _a : warnPrematureAccess();
            var ops = [];
            var currentAttributes = new Map();
            var doc2 = (this.doc);
            var str2 = "";
            var n = this._start;
            function packStr() {
                if (str2.length > 0) {
                    var attributes_1 = {};
                    var addAttributes_1 = false;
                    currentAttributes.forEach(function (value, key) {
                        addAttributes_1 = true;
                        attributes_1[key] = value;
                    });
                    var op = { insert: str2 };
                    if (addAttributes_1) {
                        op.attributes = attributes_1;
                    }
                    ops.push(op);
                    str2 = "";
                }
            }
            var computeDelta = function () {
                var _loop_5 = function () {
                    if (isVisible(n, snapshot) || prevSnapshot !== void 0 && isVisible(n, prevSnapshot)) {
                        switch (n.content.constructor) {
                            case ContentString: {
                                var cur = currentAttributes.get("ychange");
                                if (snapshot !== void 0 && !isVisible(n, snapshot)) {
                                    if (cur === void 0 || cur.user !== n.id.client || cur.type !== "removed") {
                                        packStr();
                                        currentAttributes.set("ychange", computeYChange ? computeYChange("removed", n.id) : { type: "removed" });
                                    }
                                }
                                else if (prevSnapshot !== void 0 && !isVisible(n, prevSnapshot)) {
                                    if (cur === void 0 || cur.user !== n.id.client || cur.type !== "added") {
                                        packStr();
                                        currentAttributes.set("ychange", computeYChange ? computeYChange("added", n.id) : { type: "added" });
                                    }
                                }
                                else if (cur !== void 0) {
                                    packStr();
                                    currentAttributes.delete("ychange");
                                }
                                str2 +=
                                    n.content.str;
                                break;
                            }
                            case ContentType:
                            case ContentEmbed: {
                                packStr();
                                var op = {
                                    insert: n.content.getContent()[0]
                                };
                                if (currentAttributes.size > 0) {
                                    var attrs_1 = ({});
                                    op.attributes = attrs_1;
                                    currentAttributes.forEach(function (value, key) {
                                        attrs_1[key] = value;
                                    });
                                }
                                ops.push(op);
                                break;
                            }
                            case ContentFormat:
                                if (isVisible(n, snapshot)) {
                                    packStr();
                                    updateCurrentAttributes(currentAttributes, n.content);
                                }
                                break;
                        }
                    }
                    n = n.right;
                };
                while (n !== null) {
                    _loop_5();
                }
                packStr();
            };
            if (snapshot || prevSnapshot) {
                transact(doc2, function (transaction) {
                    if (snapshot) {
                        splitSnapshotAffectedStructs(transaction, snapshot);
                    }
                    if (prevSnapshot) {
                        splitSnapshotAffectedStructs(transaction, prevSnapshot);
                    }
                    computeDelta();
                }, "cleanup");
            }
            else {
                computeDelta();
            }
            return ops;
        };
        _YText.prototype.insert = function (index, text3, attributes) {
            var _this = this;
            if (text3.length <= 0) {
                return;
            }
            var y = this.doc;
            if (y !== null) {
                transact(y, function (transaction) {
                    var pos = findPosition(transaction, _this, index, !attributes);
                    if (!attributes) {
                        attributes = {};
                        pos.currentAttributes.forEach(function (v, k) {
                            attributes[k] = v;
                        });
                    }
                    insertText(transaction, _this, pos, text3, attributes);
                });
            }
            else {
                this._pending.push(function () { return _this.insert(index, text3, attributes); });
            }
        };
        _YText.prototype.insertEmbed = function (index, embed, attributes) {
            var _this = this;
            var y = this.doc;
            if (y !== null) {
                transact(y, function (transaction) {
                    var pos = findPosition(transaction, _this, index, !attributes);
                    insertText(transaction, _this, pos, embed, attributes || {});
                });
            }
            else {
                this._pending.push(function () { return _this.insertEmbed(index, embed, attributes || {}); });
            }
        };
        _YText.prototype.delete = function (index, length2) {
            var _this = this;
            if (length2 === 0) {
                return;
            }
            var y = this.doc;
            if (y !== null) {
                transact(y, function (transaction) {
                    deleteText(transaction, findPosition(transaction, _this, index, true), length2);
                });
            }
            else {
                this._pending.push(function () { return _this.delete(index, length2); });
            }
        };
        _YText.prototype.format = function (index, length2, attributes) {
            var _this = this;
            if (length2 === 0) {
                return;
            }
            var y = this.doc;
            if (y !== null) {
                transact(y, function (transaction) {
                    var pos = findPosition(transaction, _this, index, false);
                    if (pos.right === null) {
                        return;
                    }
                    formatText(transaction, _this, pos, length2, attributes);
                });
            }
            else {
                this._pending.push(function () { return _this.format(index, length2, attributes); });
            }
        };
        _YText.prototype.removeAttribute = function (attributeName) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapDelete(transaction, _this, attributeName);
                });
            }
            else {
                this._pending.push(function () { return _this.removeAttribute(attributeName); });
            }
        };
        _YText.prototype.setAttribute = function (attributeName, attributeValue) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapSet(transaction, _this, attributeName, attributeValue);
                });
            }
            else {
                this._pending.push(function () { return _this.setAttribute(attributeName, attributeValue); });
            }
        };
        _YText.prototype.getAttribute = function (attributeName) {
            return (typeMapGet(this, attributeName));
        };
        _YText.prototype.getAttributes = function () {
            return typeMapGetAll(this);
        };
        _YText.prototype._write = function (encoder) {
            encoder.writeTypeRef(YTextRefID);
        };
        return _YText;
    }(AbstractType));
    var readYText = function (_decoder) { return new YText(); };
    var YXmlTreeWalker = (function () {
        function YXmlTreeWalker(root, f) {
            if (f === void 0) { f = function () { return true; }; }
            var _a;
            this._filter = f;
            this._root = root;
            this._currentNode =
                root._start;
            this._firstCall = true;
            (_a = root.doc) != null ? _a : warnPrematureAccess();
        }
        YXmlTreeWalker.prototype[Symbol.iterator] = function () {
            return this;
        };
        YXmlTreeWalker.prototype.next = function () {
            var n = this._currentNode;
            var type = n && n.content &&
                n.content.type;
            if (n !== null && (!this._firstCall || n.deleted || !this._filter(type))) {
                do {
                    type =
                        n.content.type;
                    if (!n.deleted && (type.constructor === YXmlElement || type.constructor === YXmlFragment) && type._start !== null) {
                        n = type._start;
                    }
                    else {
                        while (n !== null) {
                            var nxt = n.next;
                            if (nxt !== null) {
                                n = nxt;
                                break;
                            }
                            else if (n.parent === this._root) {
                                n = null;
                            }
                            else {
                                n =
                                    n.parent._item;
                            }
                        }
                    }
                } while (n !== null && (n.deleted || !this._filter(n.content.type)));
            }
            this._firstCall = false;
            if (n === null) {
                return { value: void 0, done: true };
            }
            this._currentNode = n;
            return { value: (n.content.type), done: false };
        };
        return YXmlTreeWalker;
    }());
    var YXmlFragment = (function (_super) {
        __extends(_YXmlFragment, _super);
        function _YXmlFragment() {
            var _this = _super.call(this) || this;
            _this._prelimContent = [];
            return _this;
        }
        Object.defineProperty(_YXmlFragment.prototype, "firstChild", {
            get: function () {
                var first = this._first;
                return first ? first.content.getContent()[0] : null;
            },
            enumerable: false,
            configurable: true
        });
        _YXmlFragment.prototype._integrate = function (y, item) {
            _super.prototype._integrate.call(this, y, item);
            this.insert(0, this._prelimContent);
            this._prelimContent = null;
        };
        _YXmlFragment.prototype._copy = function () {
            return new _YXmlFragment();
        };
        _YXmlFragment.prototype.clone = function () {
            var el = new _YXmlFragment();
            el.insert(0, this.toArray().map(function (item) { return item instanceof AbstractType ? item.clone() : item; }));
            return el;
        };
        Object.defineProperty(_YXmlFragment.prototype, "length", {
            get: function () {
                var _a;
                (_a = this.doc) != null ? _a : warnPrematureAccess();
                return this._prelimContent === null ? this._length : this._prelimContent.length;
            },
            enumerable: false,
            configurable: true
        });
        _YXmlFragment.prototype.createTreeWalker = function (filter) {
            return new YXmlTreeWalker(this, filter);
        };
        _YXmlFragment.prototype.querySelector = function (query) {
            query = query.toUpperCase();
            var iterator = new YXmlTreeWalker(this, function (element2) { return element2.nodeName && element2.nodeName.toUpperCase() === query; });
            var next = iterator.next();
            if (next.done) {
                return null;
            }
            else {
                return next.value;
            }
        };
        _YXmlFragment.prototype.querySelectorAll = function (query) {
            query = query.toUpperCase();
            return from(new YXmlTreeWalker(this, function (element2) { return element2.nodeName && element2.nodeName.toUpperCase() === query; }));
        };
        _YXmlFragment.prototype._callObserver = function (transaction, parentSubs) {
            callTypeObservers(this, transaction, new YXmlEvent(this, parentSubs, transaction));
        };
        _YXmlFragment.prototype.toString = function () {
            return typeListMap(this, function (xml) { return xml.toString(); }).join("");
        };
        _YXmlFragment.prototype.toJSON = function () {
            return this.toString();
        };
        _YXmlFragment.prototype.toDOM = function (_document, hooks, binding) {
            if (_document === void 0) { _document = document; }
            if (hooks === void 0) { hooks = {}; }
            var fragment = _document.createDocumentFragment();
            if (binding !== void 0) {
                binding._createAssociation(fragment, this);
            }
            typeListForEach(this, function (xmlType) {
                fragment.insertBefore(xmlType.toDOM(_document, hooks, binding), null);
            });
            return fragment;
        };
        _YXmlFragment.prototype.insert = function (index, content) {
            var _l;
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeListInsertGenerics(transaction, _this, index, content);
                });
            }
            else {
                (_l = this._prelimContent).splice.apply(_l, __spreadArray([index, 0], __read(content), false));
            }
        };
        _YXmlFragment.prototype.insertAfter = function (ref, content) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    var refItem = ref && ref instanceof AbstractType ? ref._item : ref;
                    typeListInsertGenericsAfter(transaction, _this, refItem, content);
                });
            }
            else {
                var pc = (this._prelimContent);
                var index = ref === null ? 0 : pc.findIndex(function (el) { return el === ref; }) + 1;
                if (index === 0 && ref !== null) {
                    throw create3("Reference item not found");
                }
                pc.splice.apply(pc, __spreadArray([index, 0], __read(content), false));
            }
        };
        _YXmlFragment.prototype.delete = function (index, length2) {
            var _this = this;
            if (length2 === void 0) { length2 = 1; }
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeListDelete(transaction, _this, index, length2);
                });
            }
            else {
                this._prelimContent.splice(index, length2);
            }
        };
        _YXmlFragment.prototype.toArray = function () {
            return typeListToArray(this);
        };
        _YXmlFragment.prototype.push = function (content) {
            this.insert(this.length, content);
        };
        _YXmlFragment.prototype.unshift = function (content) {
            this.insert(0, content);
        };
        _YXmlFragment.prototype.get = function (index) {
            return typeListGet(this, index);
        };
        _YXmlFragment.prototype.slice = function (start2, end) {
            if (start2 === void 0) { start2 = 0; }
            if (end === void 0) { end = this.length; }
            return typeListSlice(this, start2, end);
        };
        _YXmlFragment.prototype.forEach = function (f) {
            typeListForEach(this, f);
        };
        _YXmlFragment.prototype._write = function (encoder) {
            encoder.writeTypeRef(YXmlFragmentRefID);
        };
        return _YXmlFragment;
    }(AbstractType));
    var readYXmlFragment = function (_decoder) { return new YXmlFragment(); };
    var YXmlElement = (function (_super) {
        __extends(_YXmlElement, _super);
        function _YXmlElement(nodeName) {
            if (nodeName === void 0) { nodeName = "UNDEFINED"; }
            var _this = _super.call(this) || this;
            _this.nodeName = nodeName;
            _this._prelimAttrs = new Map();
            return _this;
        }
        Object.defineProperty(_YXmlElement.prototype, "nextSibling", {
            get: function () {
                var n = this._item ? this._item.next : null;
                return n ? (n.content.type) : null;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_YXmlElement.prototype, "prevSibling", {
            get: function () {
                var n = this._item ? this._item.prev : null;
                return n ? (n.content.type) : null;
            },
            enumerable: false,
            configurable: true
        });
        _YXmlElement.prototype._integrate = function (y, item) {
            var _this = this;
            _super.prototype._integrate.call(this, y, item);
            this._prelimAttrs.forEach(function (value, key) {
                _this.setAttribute(key, value);
            });
            this._prelimAttrs = null;
        };
        _YXmlElement.prototype._copy = function () {
            return new _YXmlElement(this.nodeName);
        };
        _YXmlElement.prototype.clone = function () {
            var el = new _YXmlElement(this.nodeName);
            var attrs = this.getAttributes();
            forEach(attrs, function (value, key) {
                el.setAttribute(key, value);
            });
            el.insert(0, this.toArray().map(function (v) { return v instanceof AbstractType ? v.clone() : v; }));
            return el;
        };
        _YXmlElement.prototype.toString = function () {
            var attrs = this.getAttributes();
            var stringBuilder = [];
            var keys2 = [];
            for (var key in attrs) {
                keys2.push(key);
            }
            keys2.sort();
            var keysLen = keys2.length;
            for (var i = 0; i < keysLen; i++) {
                var key = keys2[i];
                stringBuilder.push(key + '="' + attrs[key] + '"');
            }
            var nodeName = this.nodeName.toLocaleLowerCase();
            var attrsString = stringBuilder.length > 0 ? " " + stringBuilder.join(" ") : "";
            return "<".concat(nodeName).concat(attrsString, ">").concat(_super.prototype.toString.call(this), "</").concat(nodeName, ">");
        };
        _YXmlElement.prototype.removeAttribute = function (attributeName) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapDelete(transaction, _this, attributeName);
                });
            }
            else {
                this._prelimAttrs.delete(attributeName);
            }
        };
        _YXmlElement.prototype.setAttribute = function (attributeName, attributeValue) {
            var _this = this;
            if (this.doc !== null) {
                transact(this.doc, function (transaction) {
                    typeMapSet(transaction, _this, attributeName, attributeValue);
                });
            }
            else {
                this._prelimAttrs.set(attributeName, attributeValue);
            }
        };
        _YXmlElement.prototype.getAttribute = function (attributeName) {
            return (typeMapGet(this, attributeName));
        };
        _YXmlElement.prototype.hasAttribute = function (attributeName) {
            return (typeMapHas(this, attributeName));
        };
        _YXmlElement.prototype.getAttributes = function (snapshot) {
            return (snapshot ? typeMapGetAllSnapshot(this, snapshot) : typeMapGetAll(this));
        };
        _YXmlElement.prototype.toDOM = function (_document, hooks, binding) {
            if (_document === void 0) { _document = document; }
            if (hooks === void 0) { hooks = {}; }
            var dom = _document.createElement(this.nodeName);
            var attrs = this.getAttributes();
            for (var key in attrs) {
                var value = attrs[key];
                if (typeof value === "string") {
                    dom.setAttribute(key, value);
                }
            }
            typeListForEach(this, function (yxml) {
                dom.appendChild(yxml.toDOM(_document, hooks, binding));
            });
            if (binding !== void 0) {
                binding._createAssociation(dom, this);
            }
            return dom;
        };
        _YXmlElement.prototype._write = function (encoder) {
            encoder.writeTypeRef(YXmlElementRefID);
            encoder.writeKey(this.nodeName);
        };
        return _YXmlElement;
    }(YXmlFragment));
    var readYXmlElement = function (decoder) { return new YXmlElement(decoder.readKey()); };
    var YXmlEvent = (function (_super) {
        __extends(YXmlEvent, _super);
        function YXmlEvent(target, subs, transaction) {
            var _this = _super.call(this, target, transaction) || this;
            _this.childListChanged = false;
            _this.attributesChanged = new Set();
            subs.forEach(function (sub) {
                if (sub === null) {
                    _this.childListChanged = true;
                }
                else {
                    _this.attributesChanged.add(sub);
                }
            });
            return _this;
        }
        return YXmlEvent;
    }(YEvent));
    var YXmlHook = (function (_super) {
        __extends(_YXmlHook, _super);
        function _YXmlHook(hookName) {
            var _this = _super.call(this) || this;
            _this.hookName = hookName;
            return _this;
        }
        _YXmlHook.prototype._copy = function () {
            return new _YXmlHook(this.hookName);
        };
        _YXmlHook.prototype.clone = function () {
            var el = new _YXmlHook(this.hookName);
            this.forEach(function (value, key) {
                el.set(key, value);
            });
            return el;
        };
        _YXmlHook.prototype.toDOM = function (_document, hooks, binding) {
            if (_document === void 0) { _document = document; }
            if (hooks === void 0) { hooks = {}; }
            var hook = hooks[this.hookName];
            var dom;
            if (hook !== void 0) {
                dom = hook.createDom(this);
            }
            else {
                dom = document.createElement(this.hookName);
            }
            dom.setAttribute("data-yjs-hook", this.hookName);
            if (binding !== void 0) {
                binding._createAssociation(dom, this);
            }
            return dom;
        };
        _YXmlHook.prototype._write = function (encoder) {
            encoder.writeTypeRef(YXmlHookRefID);
            encoder.writeKey(this.hookName);
        };
        return _YXmlHook;
    }(YMap));
    var readYXmlHook = function (decoder) { return new YXmlHook(decoder.readKey()); };
    var YXmlText = (function (_super) {
        __extends(_YXmlText, _super);
        function _YXmlText() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Object.defineProperty(_YXmlText.prototype, "nextSibling", {
            get: function () {
                var n = this._item ? this._item.next : null;
                return n ? (n.content.type) : null;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_YXmlText.prototype, "prevSibling", {
            get: function () {
                var n = this._item ? this._item.prev : null;
                return n ? (n.content.type) : null;
            },
            enumerable: false,
            configurable: true
        });
        _YXmlText.prototype._copy = function () {
            return new _YXmlText();
        };
        _YXmlText.prototype.clone = function () {
            var text3 = new _YXmlText();
            text3.applyDelta(this.toDelta());
            return text3;
        };
        _YXmlText.prototype.toDOM = function (_document, hooks, binding) {
            if (_document === void 0) { _document = document; }
            var dom = _document.createTextNode(this.toString());
            if (binding !== void 0) {
                binding._createAssociation(dom, this);
            }
            return dom;
        };
        _YXmlText.prototype.toString = function () {
            return this.toDelta().map(function (delta) {
                var nestedNodes = [];
                for (var nodeName in delta.attributes) {
                    var attrs = [];
                    for (var key in delta.attributes[nodeName]) {
                        attrs.push({ key: key, value: delta.attributes[nodeName][key] });
                    }
                    attrs.sort(function (a, b) { return a.key < b.key ? -1 : 1; });
                    nestedNodes.push({ nodeName: nodeName, attrs: attrs });
                }
                nestedNodes.sort(function (a, b) { return a.nodeName < b.nodeName ? -1 : 1; });
                var str2 = "";
                for (var i = 0; i < nestedNodes.length; i++) {
                    var node = nestedNodes[i];
                    str2 += "<".concat(node.nodeName);
                    for (var j = 0; j < node.attrs.length; j++) {
                        var attr = node.attrs[j];
                        str2 += " ".concat(attr.key, "=\"").concat(attr.value, "\"");
                    }
                    str2 += ">";
                }
                str2 += delta.insert;
                for (var i = nestedNodes.length - 1; i >= 0; i--) {
                    str2 += "</".concat(nestedNodes[i].nodeName, ">");
                }
                return str2;
            }).join("");
        };
        _YXmlText.prototype.toJSON = function () {
            return this.toString();
        };
        _YXmlText.prototype._write = function (encoder) {
            encoder.writeTypeRef(YXmlTextRefID);
        };
        return _YXmlText;
    }(YText));
    var readYXmlText = function (decoder) { return new YXmlText(); };
    var AbstractStruct = (function () {
        function AbstractStruct(id2, length2) {
            this.id = id2;
            this.length = length2;
        }
        Object.defineProperty(AbstractStruct.prototype, "deleted", {
            get: function () {
                throw methodUnimplemented();
            },
            enumerable: false,
            configurable: true
        });
        AbstractStruct.prototype.mergeWith = function (right) {
            return false;
        };
        AbstractStruct.prototype.write = function (encoder, offset, encodingRef) {
            throw methodUnimplemented();
        };
        AbstractStruct.prototype.integrate = function (transaction, offset) {
            throw methodUnimplemented();
        };
        return AbstractStruct;
    }());
    var structGCRefNumber = 0;
    var GC = (function (_super) {
        __extends(GC, _super);
        function GC() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Object.defineProperty(GC.prototype, "deleted", {
            get: function () {
                return true;
            },
            enumerable: false,
            configurable: true
        });
        GC.prototype.delete = function () {
        };
        GC.prototype.mergeWith = function (right) {
            if (this.constructor !== right.constructor) {
                return false;
            }
            this.length += right.length;
            return true;
        };
        GC.prototype.integrate = function (transaction, offset) {
            if (offset > 0) {
                this.id.clock += offset;
                this.length -= offset;
            }
            addStruct(transaction.doc.store, this);
        };
        GC.prototype.write = function (encoder, offset) {
            encoder.writeInfo(structGCRefNumber);
            encoder.writeLen(this.length - offset);
        };
        GC.prototype.getMissing = function (transaction, store) {
            return null;
        };
        return GC;
    }(AbstractStruct));
    var ContentBinary = (function () {
        function _ContentBinary(content) {
            this.content = content;
        }
        _ContentBinary.prototype.getLength = function () {
            return 1;
        };
        _ContentBinary.prototype.getContent = function () {
            return [this.content];
        };
        _ContentBinary.prototype.isCountable = function () {
            return true;
        };
        _ContentBinary.prototype.copy = function () {
            return new _ContentBinary(this.content);
        };
        _ContentBinary.prototype.splice = function (offset) {
            throw methodUnimplemented();
        };
        _ContentBinary.prototype.mergeWith = function (right) {
            return false;
        };
        _ContentBinary.prototype.integrate = function (transaction, item) {
        };
        _ContentBinary.prototype.delete = function (transaction) {
        };
        _ContentBinary.prototype.gc = function (store) {
        };
        _ContentBinary.prototype.write = function (encoder, offset) {
            encoder.writeBuf(this.content);
        };
        _ContentBinary.prototype.getRef = function () {
            return 3;
        };
        return _ContentBinary;
    }());
    var readContentBinary = function (decoder) { return new ContentBinary(decoder.readBuf()); };
    var ContentDeleted = (function () {
        function _ContentDeleted(len) {
            this.len = len;
        }
        _ContentDeleted.prototype.getLength = function () {
            return this.len;
        };
        _ContentDeleted.prototype.getContent = function () {
            return [];
        };
        _ContentDeleted.prototype.isCountable = function () {
            return false;
        };
        _ContentDeleted.prototype.copy = function () {
            return new _ContentDeleted(this.len);
        };
        _ContentDeleted.prototype.splice = function (offset) {
            var right = new _ContentDeleted(this.len - offset);
            this.len = offset;
            return right;
        };
        _ContentDeleted.prototype.mergeWith = function (right) {
            this.len += right.len;
            return true;
        };
        _ContentDeleted.prototype.integrate = function (transaction, item) {
            addToDeleteSet(transaction.deleteSet, item.id.client, item.id.clock, this.len);
            item.markDeleted();
        };
        _ContentDeleted.prototype.delete = function (transaction) {
        };
        _ContentDeleted.prototype.gc = function (store) {
        };
        _ContentDeleted.prototype.write = function (encoder, offset) {
            encoder.writeLen(this.len - offset);
        };
        _ContentDeleted.prototype.getRef = function () {
            return 1;
        };
        return _ContentDeleted;
    }());
    var readContentDeleted = function (decoder) { return new ContentDeleted(decoder.readLen()); };
    var createDocFromOpts = function (guid, opts) { return new Doc(__assign(__assign({ guid: guid }, opts), { shouldLoad: opts.shouldLoad || opts.autoLoad || false })); };
    var ContentDoc = (function () {
        function _ContentDoc(doc2) {
            if (doc2._item) {
                console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid.");
            }
            this.doc = doc2;
            var opts = {};
            this.opts = opts;
            if (!doc2.gc) {
                opts.gc = false;
            }
            if (doc2.autoLoad) {
                opts.autoLoad = true;
            }
            if (doc2.meta !== null) {
                opts.meta = doc2.meta;
            }
        }
        _ContentDoc.prototype.getLength = function () {
            return 1;
        };
        _ContentDoc.prototype.getContent = function () {
            return [this.doc];
        };
        _ContentDoc.prototype.isCountable = function () {
            return true;
        };
        _ContentDoc.prototype.copy = function () {
            return new _ContentDoc(createDocFromOpts(this.doc.guid, this.opts));
        };
        _ContentDoc.prototype.splice = function (offset) {
            throw methodUnimplemented();
        };
        _ContentDoc.prototype.mergeWith = function (right) {
            return false;
        };
        _ContentDoc.prototype.integrate = function (transaction, item) {
            this.doc._item = item;
            transaction.subdocsAdded.add(this.doc);
            if (this.doc.shouldLoad) {
                transaction.subdocsLoaded.add(this.doc);
            }
        };
        _ContentDoc.prototype.delete = function (transaction) {
            if (transaction.subdocsAdded.has(this.doc)) {
                transaction.subdocsAdded.delete(this.doc);
            }
            else {
                transaction.subdocsRemoved.add(this.doc);
            }
        };
        _ContentDoc.prototype.gc = function (store) {
        };
        _ContentDoc.prototype.write = function (encoder, offset) {
            encoder.writeString(this.doc.guid);
            encoder.writeAny(this.opts);
        };
        _ContentDoc.prototype.getRef = function () {
            return 9;
        };
        return _ContentDoc;
    }());
    var readContentDoc = function (decoder) { return new ContentDoc(createDocFromOpts(decoder.readString(), decoder.readAny())); };
    var ContentEmbed = (function () {
        function _ContentEmbed(embed) {
            this.embed = embed;
        }
        _ContentEmbed.prototype.getLength = function () {
            return 1;
        };
        _ContentEmbed.prototype.getContent = function () {
            return [this.embed];
        };
        _ContentEmbed.prototype.isCountable = function () {
            return true;
        };
        _ContentEmbed.prototype.copy = function () {
            return new _ContentEmbed(this.embed);
        };
        _ContentEmbed.prototype.splice = function (offset) {
            throw methodUnimplemented();
        };
        _ContentEmbed.prototype.mergeWith = function (right) {
            return false;
        };
        _ContentEmbed.prototype.integrate = function (transaction, item) {
        };
        _ContentEmbed.prototype.delete = function (transaction) {
        };
        _ContentEmbed.prototype.gc = function (store) {
        };
        _ContentEmbed.prototype.write = function (encoder, offset) {
            encoder.writeJSON(this.embed);
        };
        _ContentEmbed.prototype.getRef = function () {
            return 5;
        };
        return _ContentEmbed;
    }());
    var readContentEmbed = function (decoder) { return new ContentEmbed(decoder.readJSON()); };
    var ContentFormat = (function () {
        function _ContentFormat(key, value) {
            this.key = key;
            this.value = value;
        }
        _ContentFormat.prototype.getLength = function () {
            return 1;
        };
        _ContentFormat.prototype.getContent = function () {
            return [];
        };
        _ContentFormat.prototype.isCountable = function () {
            return false;
        };
        _ContentFormat.prototype.copy = function () {
            return new _ContentFormat(this.key, this.value);
        };
        _ContentFormat.prototype.splice = function (_offset) {
            throw methodUnimplemented();
        };
        _ContentFormat.prototype.mergeWith = function (_right) {
            return false;
        };
        _ContentFormat.prototype.integrate = function (_transaction, item) {
            var p = (item.parent);
            p._searchMarker = null;
            p._hasFormatting = true;
        };
        _ContentFormat.prototype.delete = function (transaction) {
        };
        _ContentFormat.prototype.gc = function (store) {
        };
        _ContentFormat.prototype.write = function (encoder, offset) {
            encoder.writeKey(this.key);
            encoder.writeJSON(this.value);
        };
        _ContentFormat.prototype.getRef = function () {
            return 6;
        };
        return _ContentFormat;
    }());
    var readContentFormat = function (decoder) { return new ContentFormat(decoder.readKey(), decoder.readJSON()); };
    var ContentJSON = (function () {
        function _ContentJSON(arr) {
            this.arr = arr;
        }
        _ContentJSON.prototype.getLength = function () {
            return this.arr.length;
        };
        _ContentJSON.prototype.getContent = function () {
            return this.arr;
        };
        _ContentJSON.prototype.isCountable = function () {
            return true;
        };
        _ContentJSON.prototype.copy = function () {
            return new _ContentJSON(this.arr);
        };
        _ContentJSON.prototype.splice = function (offset) {
            var right = new _ContentJSON(this.arr.slice(offset));
            this.arr = this.arr.slice(0, offset);
            return right;
        };
        _ContentJSON.prototype.mergeWith = function (right) {
            this.arr = this.arr.concat(right.arr);
            return true;
        };
        _ContentJSON.prototype.integrate = function (transaction, item) {
        };
        _ContentJSON.prototype.delete = function (transaction) {
        };
        _ContentJSON.prototype.gc = function (store) {
        };
        _ContentJSON.prototype.write = function (encoder, offset) {
            var len = this.arr.length;
            encoder.writeLen(len - offset);
            for (var i = offset; i < len; i++) {
                var c = this.arr[i];
                encoder.writeString(c === void 0 ? "undefined" : JSON.stringify(c));
            }
        };
        _ContentJSON.prototype.getRef = function () {
            return 2;
        };
        return _ContentJSON;
    }());
    var readContentJSON = function (decoder) {
        var len = decoder.readLen();
        var cs = [];
        for (var i = 0; i < len; i++) {
            var c = decoder.readString();
            if (c === "undefined") {
                cs.push(void 0);
            }
            else {
                cs.push(JSON.parse(c));
            }
        }
        return new ContentJSON(cs);
    };
    var isDevMode = getVariable("node_env") === "development";
    var ContentAny = (function () {
        function _ContentAny(arr) {
            this.arr = arr;
            isDevMode && deepFreeze(arr);
        }
        _ContentAny.prototype.getLength = function () {
            return this.arr.length;
        };
        _ContentAny.prototype.getContent = function () {
            return this.arr;
        };
        _ContentAny.prototype.isCountable = function () {
            return true;
        };
        _ContentAny.prototype.copy = function () {
            return new _ContentAny(this.arr);
        };
        _ContentAny.prototype.splice = function (offset) {
            var right = new _ContentAny(this.arr.slice(offset));
            this.arr = this.arr.slice(0, offset);
            return right;
        };
        _ContentAny.prototype.mergeWith = function (right) {
            this.arr = this.arr.concat(right.arr);
            return true;
        };
        _ContentAny.prototype.integrate = function (transaction, item) {
        };
        _ContentAny.prototype.delete = function (transaction) {
        };
        _ContentAny.prototype.gc = function (store) {
        };
        _ContentAny.prototype.write = function (encoder, offset) {
            var len = this.arr.length;
            encoder.writeLen(len - offset);
            for (var i = offset; i < len; i++) {
                var c = this.arr[i];
                encoder.writeAny(c);
            }
        };
        _ContentAny.prototype.getRef = function () {
            return 8;
        };
        return _ContentAny;
    }());
    var readContentAny = function (decoder) {
        var len = decoder.readLen();
        var cs = [];
        for (var i = 0; i < len; i++) {
            cs.push(decoder.readAny());
        }
        return new ContentAny(cs);
    };
    var ContentString = (function () {
        function _ContentString(str2) {
            this.str = str2;
        }
        _ContentString.prototype.getLength = function () {
            return this.str.length;
        };
        _ContentString.prototype.getContent = function () {
            return this.str.split("");
        };
        _ContentString.prototype.isCountable = function () {
            return true;
        };
        _ContentString.prototype.copy = function () {
            return new _ContentString(this.str);
        };
        _ContentString.prototype.splice = function (offset) {
            var right = new _ContentString(this.str.slice(offset));
            this.str = this.str.slice(0, offset);
            var firstCharCode = this.str.charCodeAt(offset - 1);
            if (firstCharCode >= 55296 && firstCharCode <= 56319) {
                this.str = this.str.slice(0, offset - 1) + "\uFFFD";
                right.str = "\uFFFD" + right.str.slice(1);
            }
            return right;
        };
        _ContentString.prototype.mergeWith = function (right) {
            this.str += right.str;
            return true;
        };
        _ContentString.prototype.integrate = function (transaction, item) {
        };
        _ContentString.prototype.delete = function (transaction) {
        };
        _ContentString.prototype.gc = function (store) {
        };
        _ContentString.prototype.write = function (encoder, offset) {
            encoder.writeString(offset === 0 ? this.str : this.str.slice(offset));
        };
        _ContentString.prototype.getRef = function () {
            return 4;
        };
        return _ContentString;
    }());
    var readContentString = function (decoder) { return new ContentString(decoder.readString()); };
    var typeRefs = [
        readYArray,
        readYMap,
        readYText,
        readYXmlElement,
        readYXmlFragment,
        readYXmlHook,
        readYXmlText
    ];
    var YArrayRefID = 0;
    var YMapRefID = 1;
    var YTextRefID = 2;
    var YXmlElementRefID = 3;
    var YXmlFragmentRefID = 4;
    var YXmlHookRefID = 5;
    var YXmlTextRefID = 6;
    var ContentType = (function () {
        function _ContentType(type) {
            this.type = type;
        }
        _ContentType.prototype.getLength = function () {
            return 1;
        };
        _ContentType.prototype.getContent = function () {
            return [this.type];
        };
        _ContentType.prototype.isCountable = function () {
            return true;
        };
        _ContentType.prototype.copy = function () {
            return new _ContentType(this.type._copy());
        };
        _ContentType.prototype.splice = function (offset) {
            throw methodUnimplemented();
        };
        _ContentType.prototype.mergeWith = function (right) {
            return false;
        };
        _ContentType.prototype.integrate = function (transaction, item) {
            this.type._integrate(transaction.doc, item);
        };
        _ContentType.prototype.delete = function (transaction) {
            var item = this.type._start;
            while (item !== null) {
                if (!item.deleted) {
                    item.delete(transaction);
                }
                else if (item.id.clock < (transaction.beforeState.get(item.id.client) || 0)) {
                    transaction._mergeStructs.push(item);
                }
                item = item.right;
            }
            this.type._map.forEach(function (item2) {
                if (!item2.deleted) {
                    item2.delete(transaction);
                }
                else if (item2.id.clock < (transaction.beforeState.get(item2.id.client) || 0)) {
                    transaction._mergeStructs.push(item2);
                }
            });
            transaction.changed.delete(this.type);
        };
        _ContentType.prototype.gc = function (store) {
            var item = this.type._start;
            while (item !== null) {
                item.gc(store, true);
                item = item.right;
            }
            this.type._start = null;
            this.type._map.forEach(function (item2) {
                while (item2 !== null) {
                    item2.gc(store, true);
                    item2 = item2.left;
                }
            });
            this.type._map = new Map();
        };
        _ContentType.prototype.write = function (encoder, offset) {
            this.type._write(encoder);
        };
        _ContentType.prototype.getRef = function () {
            return 7;
        };
        return _ContentType;
    }());
    var readContentType = function (decoder) { return new ContentType(typeRefs[decoder.readTypeRef()](decoder)); };
    var followRedone = function (store, id2) {
        var nextID = id2;
        var diff = 0;
        var item;
        do {
            if (diff > 0) {
                nextID = createID(nextID.client, nextID.clock + diff);
            }
            item = getItem(store, nextID);
            diff = nextID.clock - item.id.clock;
            nextID = item.redone;
        } while (nextID !== null && item instanceof Item);
        return {
            item: item,
            diff: diff
        };
    };
    var keepItem = function (item, keep) {
        while (item !== null && item.keep !== keep) {
            item.keep = keep;
            item =
                item.parent._item;
        }
    };
    var splitItem = function (transaction, leftItem, diff) {
        var _l = leftItem.id, client = _l.client, clock = _l.clock;
        var rightItem = new Item(createID(client, clock + diff), leftItem, createID(client, clock + diff - 1), leftItem.right, leftItem.rightOrigin, leftItem.parent, leftItem.parentSub, leftItem.content.splice(diff));
        if (leftItem.deleted) {
            rightItem.markDeleted();
        }
        if (leftItem.keep) {
            rightItem.keep = true;
        }
        if (leftItem.redone !== null) {
            rightItem.redone = createID(leftItem.redone.client, leftItem.redone.clock + diff);
        }
        leftItem.right = rightItem;
        if (rightItem.right !== null) {
            rightItem.right.left = rightItem;
        }
        transaction._mergeStructs.push(rightItem);
        if (rightItem.parentSub !== null && rightItem.right === null) {
            rightItem.parent._map.set(rightItem.parentSub, rightItem);
        }
        leftItem.length = diff;
        return rightItem;
    };
    var isDeletedByUndoStack = function (stack, id2) { return some(stack, function (s) { return isDeleted(s.deletions, id2); }); };
    var redoItem = function (transaction, item, redoitems, itemsToDelete, ignoreRemoteMapChanges, um) {
        var doc2 = transaction.doc;
        var store = doc2.store;
        var ownClientID = doc2.clientID;
        var redone = item.redone;
        if (redone !== null) {
            return getItemCleanStart(transaction, redone);
        }
        var parentItem = (item.parent._item);
        var left = null;
        var right;
        if (parentItem !== null && parentItem.deleted === true) {
            if (parentItem.redone === null && (!redoitems.has(parentItem) || redoItem(transaction, parentItem, redoitems, itemsToDelete, ignoreRemoteMapChanges, um) === null)) {
                return null;
            }
            while (parentItem.redone !== null) {
                parentItem = getItemCleanStart(transaction, parentItem.redone);
            }
        }
        var parentType = parentItem === null ? (item.parent) : (parentItem.content.type);
        if (item.parentSub === null) {
            left = item.left;
            right = item;
            while (left !== null) {
                var leftTrace = left;
                while (leftTrace !== null &&
                    leftTrace.parent._item !== parentItem) {
                    leftTrace = leftTrace.redone === null ? null : getItemCleanStart(transaction, leftTrace.redone);
                }
                if (leftTrace !== null &&
                    leftTrace.parent._item === parentItem) {
                    left = leftTrace;
                    break;
                }
                left = left.left;
            }
            while (right !== null) {
                var rightTrace = right;
                while (rightTrace !== null &&
                    rightTrace.parent._item !== parentItem) {
                    rightTrace = rightTrace.redone === null ? null : getItemCleanStart(transaction, rightTrace.redone);
                }
                if (rightTrace !== null &&
                    rightTrace.parent._item === parentItem) {
                    right = rightTrace;
                    break;
                }
                right = right.right;
            }
        }
        else {
            right = null;
            if (item.right && !ignoreRemoteMapChanges) {
                left = item;
                while (left !== null && left.right !== null && (left.right.redone || isDeleted(itemsToDelete, left.right.id) || isDeletedByUndoStack(um.undoStack, left.right.id) || isDeletedByUndoStack(um.redoStack, left.right.id))) {
                    left = left.right;
                    while (left.redone)
                        left = getItemCleanStart(transaction, left.redone);
                }
                if (left && left.right !== null) {
                    return null;
                }
            }
            else {
                left = parentType._map.get(item.parentSub) || null;
            }
            if (left !== null &&
                left.parent._item !== parentItem) {
                left = parentType._map.get(item.parentSub) || null;
            }
        }
        var nextClock = getState(store, ownClientID);
        var nextId = createID(ownClientID, nextClock);
        var redoneItem = new Item(nextId, left, left && left.lastId, right, right && right.id, parentType, item.parentSub, item.content.copy());
        item.redone = nextId;
        keepItem(redoneItem, true);
        redoneItem.integrate(transaction, 0);
        return redoneItem;
    };
    var Item = (function (_super) {
        __extends(_Item, _super);
        function _Item(id2, left, origin, right, rightOrigin, parent, parentSub, content) {
            var _this = _super.call(this, id2, content.getLength()) || this;
            _this.origin = origin;
            _this.left = left;
            _this.right = right;
            _this.rightOrigin = rightOrigin;
            _this.parent = parent;
            _this.parentSub = parentSub;
            _this.redone = null;
            _this.content = content;
            _this.info = _this.content.isCountable() ? BIT2 : 0;
            return _this;
        }
        Object.defineProperty(_Item.prototype, "marker", {
            get: function () {
                return (this.info & BIT4) > 0;
            },
            set: function (isMarked) {
                if ((this.info & BIT4) > 0 !== isMarked) {
                    this.info ^= BIT4;
                }
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_Item.prototype, "keep", {
            get: function () {
                return (this.info & BIT1) > 0;
            },
            set: function (doKeep) {
                if (this.keep !== doKeep) {
                    this.info ^= BIT1;
                }
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_Item.prototype, "countable", {
            get: function () {
                return (this.info & BIT2) > 0;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_Item.prototype, "deleted", {
            get: function () {
                return (this.info & BIT3) > 0;
            },
            set: function (doDelete) {
                if (this.deleted !== doDelete) {
                    this.info ^= BIT3;
                }
            },
            enumerable: false,
            configurable: true
        });
        _Item.prototype.markDeleted = function () {
            this.info |= BIT3;
        };
        _Item.prototype.getMissing = function (transaction, store) {
            if (this.origin && this.origin.client !== this.id.client && this.origin.clock >= getState(store, this.origin.client)) {
                return this.origin.client;
            }
            if (this.rightOrigin && this.rightOrigin.client !== this.id.client && this.rightOrigin.clock >= getState(store, this.rightOrigin.client)) {
                return this.rightOrigin.client;
            }
            if (this.parent && this.parent.constructor === ID && this.id.client !== this.parent.client && this.parent.clock >= getState(store, this.parent.client)) {
                return this.parent.client;
            }
            if (this.origin) {
                this.left = getItemCleanEnd(transaction, store, this.origin);
                this.origin = this.left.lastId;
            }
            if (this.rightOrigin) {
                this.right = getItemCleanStart(transaction, this.rightOrigin);
                this.rightOrigin = this.right.id;
            }
            if (this.left && this.left.constructor === GC || this.right && this.right.constructor === GC) {
                this.parent = null;
            }
            else if (!this.parent) {
                if (this.left && this.left.constructor === _Item) {
                    this.parent = this.left.parent;
                    this.parentSub = this.left.parentSub;
                }
                else if (this.right && this.right.constructor === _Item) {
                    this.parent = this.right.parent;
                    this.parentSub = this.right.parentSub;
                }
            }
            else if (this.parent.constructor === ID) {
                var parentItem = getItem(store, this.parent);
                if (parentItem.constructor === GC) {
                    this.parent = null;
                }
                else {
                    this.parent =
                        parentItem.content.type;
                }
            }
            return null;
        };
        _Item.prototype.integrate = function (transaction, offset) {
            if (offset > 0) {
                this.id.clock += offset;
                this.left = getItemCleanEnd(transaction, transaction.doc.store, createID(this.id.client, this.id.clock - 1));
                this.origin = this.left.lastId;
                this.content = this.content.splice(offset);
                this.length -= offset;
            }
            if (this.parent) {
                if (!this.left && (!this.right || this.right.left !== null) || this.left && this.left.right !== this.right) {
                    var left = this.left;
                    var o = void 0;
                    if (left !== null) {
                        o = left.right;
                    }
                    else if (this.parentSub !== null) {
                        o =
                            this.parent._map.get(this.parentSub) || null;
                        while (o !== null && o.left !== null) {
                            o = o.left;
                        }
                    }
                    else {
                        o =
                            this.parent._start;
                    }
                    var conflictingItems = new Set();
                    var itemsBeforeOrigin = new Set();
                    while (o !== null && o !== this.right) {
                        itemsBeforeOrigin.add(o);
                        conflictingItems.add(o);
                        if (compareIDs(this.origin, o.origin)) {
                            if (o.id.client < this.id.client) {
                                left = o;
                                conflictingItems.clear();
                            }
                            else if (compareIDs(this.rightOrigin, o.rightOrigin)) {
                                break;
                            }
                        }
                        else if (o.origin !== null && itemsBeforeOrigin.has(getItem(transaction.doc.store, o.origin))) {
                            if (!conflictingItems.has(getItem(transaction.doc.store, o.origin))) {
                                left = o;
                                conflictingItems.clear();
                            }
                        }
                        else {
                            break;
                        }
                        o = o.right;
                    }
                    this.left = left;
                }
                if (this.left !== null) {
                    var right = this.left.right;
                    this.right = right;
                    this.left.right = this;
                }
                else {
                    var r = void 0;
                    if (this.parentSub !== null) {
                        r =
                            this.parent._map.get(this.parentSub) || null;
                        while (r !== null && r.left !== null) {
                            r = r.left;
                        }
                    }
                    else {
                        r =
                            this.parent._start;
                        this.parent._start = this;
                    }
                    this.right = r;
                }
                if (this.right !== null) {
                    this.right.left = this;
                }
                else if (this.parentSub !== null) {
                    this.parent._map.set(this.parentSub, this);
                    if (this.left !== null) {
                        this.left.delete(transaction);
                    }
                }
                if (this.parentSub === null && this.countable && !this.deleted) {
                    this.parent._length += this.length;
                }
                addStruct(transaction.doc.store, this);
                this.content.integrate(transaction, this);
                addChangedTypeToTransaction(transaction, this.parent, this.parentSub);
                if (this.parent._item !== null &&
                    this.parent._item.deleted || this.parentSub !== null && this.right !== null) {
                    this.delete(transaction);
                }
            }
            else {
                new GC(this.id, this.length).integrate(transaction, 0);
            }
        };
        Object.defineProperty(_Item.prototype, "next", {
            get: function () {
                var n = this.right;
                while (n !== null && n.deleted) {
                    n = n.right;
                }
                return n;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_Item.prototype, "prev", {
            get: function () {
                var n = this.left;
                while (n !== null && n.deleted) {
                    n = n.left;
                }
                return n;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(_Item.prototype, "lastId", {
            get: function () {
                return this.length === 1 ? this.id : createID(this.id.client, this.id.clock + this.length - 1);
            },
            enumerable: false,
            configurable: true
        });
        _Item.prototype.mergeWith = function (right) {
            var _this = this;
            if (this.constructor === right.constructor && compareIDs(right.origin, this.lastId) && this.right === right && compareIDs(this.rightOrigin, right.rightOrigin) && this.id.client === right.id.client && this.id.clock + this.length === right.id.clock && this.deleted === right.deleted && this.redone === null && right.redone === null && this.content.constructor === right.content.constructor && this.content.mergeWith(right.content)) {
                var searchMarker = (this.parent._searchMarker);
                if (searchMarker) {
                    searchMarker.forEach(function (marker) {
                        if (marker.p === right) {
                            marker.p = _this;
                            if (!_this.deleted && _this.countable) {
                                marker.index -= _this.length;
                            }
                        }
                    });
                }
                if (right.keep) {
                    this.keep = true;
                }
                this.right = right.right;
                if (this.right !== null) {
                    this.right.left = this;
                }
                this.length += right.length;
                return true;
            }
            return false;
        };
        _Item.prototype.delete = function (transaction) {
            if (!this.deleted) {
                var parent = (this.parent);
                if (this.countable && this.parentSub === null) {
                    parent._length -= this.length;
                }
                this.markDeleted();
                addToDeleteSet(transaction.deleteSet, this.id.client, this.id.clock, this.length);
                addChangedTypeToTransaction(transaction, parent, this.parentSub);
                this.content.delete(transaction);
            }
        };
        _Item.prototype.gc = function (store, parentGCd) {
            if (!this.deleted) {
                throw unexpectedCase();
            }
            this.content.gc(store);
            if (parentGCd) {
                replaceStruct(store, this, new GC(this.id, this.length));
            }
            else {
                this.content = new ContentDeleted(this.length);
            }
        };
        _Item.prototype.write = function (encoder, offset) {
            var origin = offset > 0 ? createID(this.id.client, this.id.clock + offset - 1) : this.origin;
            var rightOrigin = this.rightOrigin;
            var parentSub = this.parentSub;
            var info = this.content.getRef() & BITS5 | (origin === null ? 0 : BIT8) |
                (rightOrigin === null ? 0 : BIT7) |
                (parentSub === null ? 0 : BIT6);
            encoder.writeInfo(info);
            if (origin !== null) {
                encoder.writeLeftID(origin);
            }
            if (rightOrigin !== null) {
                encoder.writeRightID(rightOrigin);
            }
            if (origin === null && rightOrigin === null) {
                var parent = (this.parent);
                if (parent._item !== void 0) {
                    var parentItem = parent._item;
                    if (parentItem === null) {
                        var ykey = findRootTypeKey(parent);
                        encoder.writeParentInfo(true);
                        encoder.writeString(ykey);
                    }
                    else {
                        encoder.writeParentInfo(false);
                        encoder.writeLeftID(parentItem.id);
                    }
                }
                else if (parent.constructor === String) {
                    encoder.writeParentInfo(true);
                    encoder.writeString(parent);
                }
                else if (parent.constructor === ID) {
                    encoder.writeParentInfo(false);
                    encoder.writeLeftID(parent);
                }
                else {
                    unexpectedCase();
                }
                if (parentSub !== null) {
                    encoder.writeString(parentSub);
                }
            }
            this.content.write(encoder, offset);
        };
        return _Item;
    }(AbstractStruct));
    var readItemContent = function (decoder, info) { return contentRefs[info & BITS5](decoder); };
    var contentRefs = [
        function () {
            unexpectedCase();
        },
        readContentDeleted,
        readContentJSON,
        readContentBinary,
        readContentString,
        readContentEmbed,
        readContentFormat,
        readContentType,
        readContentAny,
        readContentDoc,
        function () {
            unexpectedCase();
        }
    ];
    var structSkipRefNumber = 10;
    var Skip = (function (_super) {
        __extends(Skip, _super);
        function Skip() {
            return _super !== null && _super.apply(this, arguments) || this;
        }
        Object.defineProperty(Skip.prototype, "deleted", {
            get: function () {
                return true;
            },
            enumerable: false,
            configurable: true
        });
        Skip.prototype.delete = function () {
        };
        Skip.prototype.mergeWith = function (right) {
            if (this.constructor !== right.constructor) {
                return false;
            }
            this.length += right.length;
            return true;
        };
        Skip.prototype.integrate = function (transaction, offset) {
            unexpectedCase();
        };
        Skip.prototype.write = function (encoder, offset) {
            encoder.writeInfo(structSkipRefNumber);
            writeVarUint(encoder.restEncoder, this.length - offset);
        };
        Skip.prototype.getMissing = function (transaction, store) {
            return null;
        };
        return Skip;
    }(AbstractStruct));
    var glo = (typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
    var importIdentifier = "__ $YJS$ __";
    if (glo[importIdentifier] === true) {
        console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438");
    }
    glo[importIdentifier] = true;
    var LIST_FORMAT_VERSION = 1;
    var LIST_TYPES = ["checklist", "numbered", "bulleted", "board"];
    var LIST_DENSITIES = ["comfortable", "compact"];
    var COMPLETED_PLACEMENTS = ["inline", "bottom", "hidden"];
    var LIST_COLORS = ["gray", "red", "orange", "amber", "green", "teal", "blue", "indigo", "purple", "pink"];
    var DEFAULT_COLUMNS = [
        { id: "todo", name: "To do" },
        { id: "doing", name: "Doing" },
        { id: "done", name: "Done" }
    ];
    var DEFAULT_SETTINGS = {
        type: "checklist",
        color: "blue",
        density: "comfortable",
        completed: "inline",
        columns: DEFAULT_COLUMNS.map(function (c) { return (__assign({}, c)); })
    };
    function newId() {
        return globalThis.crypto.randomUUID();
    }
    function createList(overrides) {
        if (overrides === void 0) { overrides = {}; }
        return {
            version: LIST_FORMAT_VERSION,
            frontMatter: {},
            settings: __assign(__assign(__assign({}, DEFAULT_SETTINGS), { columns: DEFAULT_SETTINGS.columns.map(function (c) { return (__assign({}, c)); }) }), overrides),
            items: []
        };
    }
    function createItem(fields) {
        if (fields === void 0) { fields = {}; }
        return __assign({ id: newId(), name: "" }, fields);
    }
    var isObject2 = function (v) { return !!v && typeof v === "object" && !Array.isArray(v); };
    var str = function (v) { return typeof v === "string" ? v : void 0; };
    var oneOf2 = function (options, v, fallback) { return options.includes(v) ? v : fallback; };
    function parsePerson(v) {
        if (!isObject2(v))
            return void 0;
        var userId = str(v.userId);
        var name = str(v.name);
        if (userId)
            return name ? { userId: userId, name: name } : { userId: userId };
        if (name && name.trim())
            return { name: name };
        return void 0;
    }
    function parseFrontMatter(v) {
        var e_13, _l;
        if (!isObject2(v))
            return {};
        var out = {};
        try {
            for (var _m = __values(Object.entries(v)), _p = _m.next(); !_p.done; _p = _m.next()) {
                var _q = __read(_p.value, 2), key = _q[0], value = _q[1];
                if (typeof value === "string" || typeof value === "number" || typeof value === "boolean")
                    out[key] = value;
                else if (Array.isArray(value))
                    out[key] = value.filter(function (x) { return typeof x === "string"; });
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
            }
            finally { if (e_13) throw e_13.error; }
        }
        return out;
    }
    function parseColumns(v) {
        var e_14, _l;
        var _a;
        if (!Array.isArray(v))
            return DEFAULT_COLUMNS.map(function (c) { return (__assign({}, c)); });
        var seen = new Set();
        var columns = [];
        try {
            for (var v_1 = __values(v), v_1_1 = v_1.next(); !v_1_1.done; v_1_1 = v_1.next()) {
                var c = v_1_1.value;
                if (!isObject2(c))
                    continue;
                var id2 = str(c.id);
                if (!id2 || seen.has(id2))
                    continue;
                seen.add(id2);
                columns.push({ id: id2, name: (_a = str(c.name)) != null ? _a : id2 });
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (v_1_1 && !v_1_1.done && (_l = v_1.return)) _l.call(v_1);
            }
            finally { if (e_14) throw e_14.error; }
        }
        return columns.length ? columns : DEFAULT_COLUMNS.map(function (c) { return (__assign({}, c)); });
    }
    function parseSettings(v) {
        var s = isObject2(v) ? v : {};
        var icon = str(s.icon);
        return __assign(__assign({ type: oneOf2(LIST_TYPES, s.type, DEFAULT_SETTINGS.type), color: oneOf2(LIST_COLORS, s.color, DEFAULT_SETTINGS.color) }, icon ? { icon: icon } : {}), { density: oneOf2(LIST_DENSITIES, s.density, DEFAULT_SETTINGS.density), completed: oneOf2(COMPLETED_PLACEMENTS, s.completed, DEFAULT_SETTINGS.completed), columns: parseColumns(s.columns) });
    }
    var ITEM_KEYS = new Set(["id", "name", "description", "due", "completedAt", "completedBy", "owner", "column"]);
    var DOC_KEYS = new Set(["version", "frontMatter", "settings", "items"]);
    function extraOf(v, known) {
        var extra = Object.fromEntries(Object.entries(v).filter(function (_l) {
            var _m = __read(_l, 1), k = _m[0];
            return !known.has(k);
        }));
        return Object.keys(extra).length ? extra : void 0;
    }
    function parseItem(v, seen) {
        var _a;
        if (!isObject2(v))
            return null;
        var id2 = str(v.id);
        if (!id2 || seen.has(id2))
            id2 = newId();
        seen.add(id2);
        var item = { id: id2, name: (_a = str(v.name)) != null ? _a : "" };
        var description = str(v.description);
        if (description)
            item.description = description;
        var due = str(v.due);
        if (due)
            item.due = due;
        var completedAt = str(v.completedAt);
        if (completedAt)
            item.completedAt = completedAt;
        var completedBy = parsePerson(v.completedBy);
        if (completedBy)
            item.completedBy = completedBy;
        var owner = parsePerson(v.owner);
        if (owner)
            item.owner = owner;
        var column = str(v.column);
        if (column)
            item.column = column;
        var extra = extraOf(v, ITEM_KEYS);
        if (extra)
            item.extra = extra;
        return item;
    }
    function parseList(raw) {
        var value;
        try {
            value = JSON.parse(raw);
        }
        catch (e) {
            return null;
        }
        if (!isObject2(value) || !Array.isArray(value.items))
            return null;
        var seen = new Set();
        var doc2 = {
            version: typeof value.version === "number" ? value.version : LIST_FORMAT_VERSION,
            frontMatter: parseFrontMatter(value.frontMatter),
            settings: parseSettings(value.settings),
            items: value.items.map(function (i) { return parseItem(i, seen); }).filter(function (i) { return i !== null; })
        };
        var extra = extraOf(value, DOC_KEYS);
        if (extra)
            doc2.extra = extra;
        return doc2;
    }
    function serializeList(doc2) {
        var items = doc2.items.map(function (_l) {
            var extra = _l.extra, item = __rest(_l, ["extra"]);
            return (__assign(__assign({}, extra), item));
        });
        return JSON.stringify(__assign(__assign({}, doc2.extra), { version: Math.max(doc2.version, LIST_FORMAT_VERSION), frontMatter: doc2.frontMatter, settings: doc2.settings, items: items }));
    }
    function updateSettings(doc2, patch) {
        return __assign(__assign({}, doc2), { settings: __assign(__assign({}, doc2.settings), patch) });
    }
    function insertItem(doc2, item, afterId) {
        var at = afterId ? doc2.items.findIndex(function (i) { return i.id === afterId; }) : -1;
        var items = __spreadArray([], __read(doc2.items), false);
        items.splice(at < 0 ? items.length : at + 1, 0, item);
        return __assign(__assign({}, doc2), { items: items });
    }
    function updateItem(doc2, id2, patch) {
        var changed = false;
        var items = doc2.items.map(function (item) {
            var e_15, _l;
            if (item.id !== id2)
                return item;
            changed = true;
            var next = __assign(__assign({}, item), patch);
            try {
                for (var _m = __values(["description", "due", "completedAt", "completedBy", "owner", "column"]), _p = _m.next(); !_p.done; _p = _m.next()) {
                    var key = _p.value;
                    if (next[key] === void 0 || next[key] === "")
                        delete next[key];
                }
            }
            catch (e_15_1) { e_15 = { error: e_15_1 }; }
            finally {
                try {
                    if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                }
                finally { if (e_15) throw e_15.error; }
            }
            return next;
        });
        return changed ? __assign(__assign({}, doc2), { items: items }) : doc2;
    }
    function removeItem(doc2, id2) {
        var items = doc2.items.filter(function (i) { return i.id !== id2; });
        return items.length === doc2.items.length ? doc2 : __assign(__assign({}, doc2), { items: items });
    }
    function moveItem(doc2, id2, toIndex) {
        var from2 = doc2.items.findIndex(function (i) { return i.id === id2; });
        if (from2 < 0)
            return doc2;
        var items = __spreadArray([], __read(doc2.items), false);
        var _l = __read(items.splice(from2, 1), 1), item = _l[0];
        var to = Math.max(0, Math.min(items.length, toIndex));
        if (to === from2)
            return doc2;
        items.splice(to, 0, item);
        return __assign(__assign({}, doc2), { items: items });
    }
    var isCompleted = function (item) { return !!item.completedAt; };
    function setCompleted(doc2, id2, completed, by, now) {
        if (now === void 0) { now = function () { return new Date(); }; }
        var _a, _b;
        var lastColumn = (_a = doc2.settings.columns[doc2.settings.columns.length - 1]) == null ? void 0 : _a.id;
        var firstColumn = (_b = doc2.settings.columns[0]) == null ? void 0 : _b.id;
        if (completed) {
            return updateItem(doc2, id2, __assign({ completedAt: now().toISOString(), completedBy: by }, doc2.settings.type === "board" && lastColumn ? { column: lastColumn } : {}));
        }
        var item = doc2.items.find(function (i) { return i.id === id2; });
        return updateItem(doc2, id2, __assign({ completedAt: void 0, completedBy: void 0 }, doc2.settings.type === "board" && (item == null ? void 0 : item.column) === lastColumn && firstColumn && firstColumn !== lastColumn ? { column: firstColumn } : {}));
    }
    function columnOf(doc2, item) {
        var ids = doc2.settings.columns.map(function (c) { return c.id; });
        return item.column && ids.includes(item.column) ? item.column : ids[0];
    }
    function moveToColumn(doc2, id2, columnId, by, now) {
        if (now === void 0) { now = function () { return new Date(); }; }
        var _a;
        var item = doc2.items.find(function (i) { return i.id === id2; });
        if (!item)
            return doc2;
        var lastColumn = (_a = doc2.settings.columns[doc2.settings.columns.length - 1]) == null ? void 0 : _a.id;
        var done = columnId === lastColumn;
        return updateItem(doc2, id2, __assign(__assign({ column: columnId }, done && !item.completedAt ? { completedAt: now().toISOString(), completedBy: by } : {}), !done && item.completedAt ? { completedAt: void 0, completedBy: void 0 } : {}));
    }
    function placeCard(doc2, id2, columnId, beforeId, by, now) {
        if (now === void 0) { now = function () { return new Date(); }; }
        if (beforeId === id2)
            return doc2;
        var moved = moveToColumn(doc2, id2, columnId, by, now);
        var without = moved.items.filter(function (i) { return i.id !== id2; });
        var card = moved.items.find(function (i) { return i.id === id2; });
        if (!card)
            return doc2;
        var at;
        if (beforeId) {
            at = without.findIndex(function (i) { return i.id === beforeId; });
        }
        else {
            var last2_1 = -1;
            without.forEach(function (i, index) {
                if (columnOf(moved, i) === columnId)
                    last2_1 = index;
            });
            at = last2_1 < 0 ? without.length : last2_1 + 1;
        }
        if (at < 0)
            at = without.length;
        var items = __spreadArray(__spreadArray(__spreadArray([], __read(without.slice(0, at)), false), [card], false), __read(without.slice(at)), false);
        return items.every(function (item, index) { return item === doc2.items[index]; }) ? doc2 : __assign(__assign({}, moved), { items: items });
    }
    function visibleItems(doc2) {
        var _l = doc2.settings, type = _l.type, completed = _l.completed;
        if (type === "bulleted" || completed === "inline")
            return doc2.items;
        if (completed === "hidden")
            return doc2.items.filter(function (i) { return !isCompleted(i); });
        return __spreadArray(__spreadArray([], __read(doc2.items.filter(function (i) { return !isCompleted(i); })), false), __read(doc2.items.filter(isCompleted)), false);
    }
    function extractListText(raw) {
        var e_16, _l, e_17, _m;
        var doc2 = raw ? parseList(raw) : null;
        if (!doc2)
            return "";
        var parts = [];
        try {
            for (var _p = __values(Object.values(doc2.frontMatter)), _q = _p.next(); !_q.done; _q = _p.next()) {
                var value = _q.value;
                if (Array.isArray(value))
                    parts.push.apply(parts, __spreadArray([], __read(value), false));
                else
                    parts.push(String(value));
            }
        }
        catch (e_16_1) { e_16 = { error: e_16_1 }; }
        finally {
            try {
                if (_q && !_q.done && (_l = _p.return)) _l.call(_p);
            }
            finally { if (e_16) throw e_16.error; }
        }
        try {
            for (var _s = __values(doc2.items), _u = _s.next(); !_u.done; _u = _s.next()) {
                var item = _u.value;
                if (item.name)
                    parts.push(item.name);
                if (item.description)
                    parts.push(item.description);
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_u && !_u.done && (_m = _s.return)) _m.call(_s);
            }
            finally { if (e_17) throw e_17.error; }
        }
        return parts.join(" ").replace(/\s+/g, " ").trim();
    }
    function bytesToBase64(bytes2) {
        var s = "";
        for (var i = 0; i < bytes2.length; i += 32768)
            s += String.fromCharCode.apply(String, __spreadArray([], __read(bytes2.subarray(i, i + 32768)), false));
        return btoa(s);
    }
    function base64ToBytes(text3) {
        var s = atob(text3);
        var out = new Uint8Array(s.length);
        for (var i = 0; i < s.length; i++)
            out[i] = s.charCodeAt(i);
        return out;
    }
    var LOCAL = "local";
    var REMOTE = "remote";
    var SNAPSHOT = "snapshot";
    var RECONCILE = "reconcile";
    var ITEM_FIELDS = ["name", "description", "due", "completedAt", "completedBy", "owner", "column", "extra"];
    var DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    function midpoint(a, b) {
        var _a;
        if (b !== null) {
            var n = 0;
            while (((_a = a[n]) != null ? _a : "0") === b[n])
                n++;
            if (n > 0)
                return b.slice(0, n) + midpoint(a.slice(n), b.slice(n));
        }
        var da = a ? DIGITS.indexOf(a[0]) : 0;
        var db = b !== null ? DIGITS.indexOf(b[0]) : DIGITS.length;
        if (db - da > 1)
            return DIGITS[Math.round((da + db) / 2)];
        if (b !== null && b.length > 1)
            return b.slice(0, 1);
        return DIGITS[da] + midpoint(a.slice(1), null);
    }
    function keyBetween(a, b) {
        if (a !== null && b !== null && a >= b)
            throw new Error("keyBetween: ".concat(a, " >= ").concat(b));
        return midpoint(a != null ? a : "", b);
    }
    function keysBetween(a, b, n) {
        if (n <= 0)
            return [];
        var c = keyBetween(a, b);
        if (n === 1)
            return [c];
        var left = Math.floor((n - 1) / 2);
        return __spreadArray(__spreadArray(__spreadArray([], __read(keysBetween(a, c, left)), false), [c], false), __read(keysBetween(c, b, n - 1 - left)), false);
    }
    function longestIncreasing(values) {
        var tails = [];
        var prev = new Array(values.length).fill(-1);
        values.forEach(function (v, i) {
            if (v === null)
                return;
            var lo = 0;
            var hi = tails.length;
            while (lo < hi) {
                var mid = lo + hi >> 1;
                if (values[tails[mid]] < v)
                    lo = mid + 1;
                else
                    hi = mid;
            }
            if (lo > 0)
                prev[i] = tails[lo - 1];
            tails[lo] = i;
        });
        var keep = new Set();
        for (var i = tails.length ? tails[tails.length - 1] : -1; i !== -1; i = prev[i])
            keep.add(i);
        return keep;
    }
    function positionsFor(ids, existing) {
        var _a;
        var current = ids.map(function (id2) {
            var _a2;
            return (_a2 = existing.get(id2)) != null ? _a2 : null;
        });
        var keep = longestIncreasing(current);
        var out = new Map();
        var i = 0;
        while (i < ids.length) {
            if (keep.has(i)) {
                out.set(ids[i], current[i]);
                i++;
                continue;
            }
            var j = i;
            while (j < ids.length && !keep.has(j))
                j++;
            var lower = i > 0 ? (_a = out.get(ids[i - 1])) != null ? _a : null : null;
            var upper = j < ids.length ? current[j] : null;
            keysBetween(lower, upper, j - i).forEach(function (key, k) { return out.set(ids[i + k], key); });
            i = j;
        }
        return out;
    }
    function same(a, b) {
        return a === b || JSON.stringify(a) === JSON.stringify(b);
    }
    function put(map2, key, value) {
        if (value === void 0) {
            if (map2.has(key))
                map2.delete(key);
        }
        else if (!same(map2.get(key), value)) {
            map2.set(key, value);
        }
    }
    function syncRecord(map2, record) {
        var e_18, _l, e_19, _m;
        try {
            for (var _p = __values(Array.from(map2.keys())), _q = _p.next(); !_q.done; _q = _p.next()) {
                var key = _q.value;
                if (!(key in record))
                    map2.delete(key);
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_q && !_q.done && (_l = _p.return)) _l.call(_p);
            }
            finally { if (e_18) throw e_18.error; }
        }
        try {
            for (var _s = __values(Object.entries(record)), _u = _s.next(); !_u.done; _u = _s.next()) {
                var _v = __read(_u.value, 2), key = _v[0], value = _v[1];
                put(map2, key, value);
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (_u && !_u.done && (_m = _s.return)) _m.call(_s);
            }
            finally { if (e_19) throw e_19.error; }
        }
    }
    function writeList(ydoc, doc2, origin) {
        if (origin === void 0) { origin = LOCAL; }
        ydoc.transact(function () {
            var e_20, _l, e_21, _m, e_22, _p;
            var _a;
            var meta = ydoc.getMap("meta");
            put(meta, "version", doc2.version);
            var _q = (_a = doc2.extra) != null ? _a : {}, _relay = _q.relay, extra = __rest(_q, ["relay"]);
            put(meta, "extra", Object.keys(extra).length ? extra : void 0);
            syncRecord(ydoc.getMap("settings"), doc2.settings);
            syncRecord(ydoc.getMap("frontMatter"), doc2.frontMatter);
            var items = ydoc.getMap("items");
            var wanted = new Set(doc2.items.map(function (i) { return i.id; }));
            try {
                for (var _s = __values(Array.from(items.keys())), _u = _s.next(); !_u.done; _u = _s.next()) {
                    var id2 = _u.value;
                    if (!wanted.has(id2))
                        items.delete(id2);
                }
            }
            catch (e_20_1) { e_20 = { error: e_20_1 }; }
            finally {
                try {
                    if (_u && !_u.done && (_l = _s.return)) _l.call(_s);
                }
                finally { if (e_20) throw e_20.error; }
            }
            var existing = new Map();
            items.forEach(function (m, id2) {
                var pos = m.get("pos");
                if (typeof pos === "string")
                    existing.set(id2, pos);
            });
            var positions = positionsFor(doc2.items.map(function (i) { return i.id; }), existing);
            try {
                for (var _v = __values(doc2.items), _w = _v.next(); !_w.done; _w = _v.next()) {
                    var item = _w.value;
                    var m = items.get(item.id);
                    if (!m) {
                        m = new YMap();
                        items.set(item.id, m);
                    }
                    put(m, "pos", positions.get(item.id));
                    try {
                        for (var ITEM_FIELDS_1 = (e_22 = void 0, __values(ITEM_FIELDS)), ITEM_FIELDS_1_1 = ITEM_FIELDS_1.next(); !ITEM_FIELDS_1_1.done; ITEM_FIELDS_1_1 = ITEM_FIELDS_1.next()) {
                            var field = ITEM_FIELDS_1_1.value;
                            put(m, field, item[field]);
                        }
                    }
                    catch (e_22_1) { e_22 = { error: e_22_1 }; }
                    finally {
                        try {
                            if (ITEM_FIELDS_1_1 && !ITEM_FIELDS_1_1.done && (_p = ITEM_FIELDS_1.return)) _p.call(ITEM_FIELDS_1);
                        }
                        finally { if (e_22) throw e_22.error; }
                    }
                }
            }
            catch (e_21_1) { e_21 = { error: e_21_1 }; }
            finally {
                try {
                    if (_w && !_w.done && (_m = _v.return)) _m.call(_v);
                }
                finally { if (e_21) throw e_21.error; }
            }
        }, origin);
    }
    function readList(ydoc, prev) {
        var meta = ydoc.getMap("meta");
        var base = createList();
        var settings = __assign(__assign({}, base.settings), ydoc.getMap("settings").toJSON());
        var frontMatter = ydoc.getMap("frontMatter").toJSON();
        var before = new Map(prev == null ? void 0 : prev.items.map(function (i) { return [i.id, i]; }));
        var rows = [];
        ydoc.getMap("items").forEach(function (m, id2) {
            var e_23, _l;
            var _a;
            var item = { id: id2, name: "" };
            try {
                for (var ITEM_FIELDS_2 = __values(ITEM_FIELDS), ITEM_FIELDS_2_1 = ITEM_FIELDS_2.next(); !ITEM_FIELDS_2_1.done; ITEM_FIELDS_2_1 = ITEM_FIELDS_2.next()) {
                    var field = ITEM_FIELDS_2_1.value;
                    var value = m.get(field);
                    if (value !== void 0)
                        item[field] = value;
                }
            }
            catch (e_23_1) { e_23 = { error: e_23_1 }; }
            finally {
                try {
                    if (ITEM_FIELDS_2_1 && !ITEM_FIELDS_2_1.done && (_l = ITEM_FIELDS_2.return)) _l.call(ITEM_FIELDS_2);
                }
                finally { if (e_23) throw e_23.error; }
            }
            if (typeof item.name !== "string")
                item.name = "";
            var old = before.get(id2);
            rows.push({ pos: String((_a = m.get("pos")) != null ? _a : ""), item: old && same(old, item) ? old : item });
        });
        rows.sort(function (a, b) { return a.pos < b.pos ? -1 : a.pos > b.pos ? 1 : a.item.id < b.item.id ? -1 : 1; });
        var extra = meta.get("extra");
        var doc2 = {
            version: typeof meta.get("version") === "number" ? meta.get("version") : base.version,
            frontMatter: prev && same(prev.frontMatter, frontMatter) ? prev.frontMatter : frontMatter,
            settings: prev && same(prev.settings, settings) ? prev.settings : settings,
            items: rows.map(function (r) { return r.item; })
        };
        if (extra)
            doc2.extra = extra;
        if (prev && serializeList(prev) === serializeList(doc2))
            return prev;
        return doc2;
    }
    function seedState(doc2) {
        var seed = new Doc();
        seed.clientID = 1;
        writeList(seed, doc2, SNAPSHOT);
        return encodeStateAsUpdate(seed);
    }
    function relayOf(doc2) {
        var _a;
        var relay = (_a = doc2.extra) == null ? void 0 : _a.relay;
        if (!relay || typeof relay.seq !== "number" || typeof relay.state !== "string")
            return null;
        try {
            return { seq: relay.seq, state: base64ToBytes(relay.state) };
        }
        catch (e) {
            return null;
        }
    }
    function loadSnapshot(ydoc, raw) {
        var _a;
        var doc2 = parseList(raw);
        if (!doc2)
            throw new Error("not a list");
        var relay = relayOf(doc2);
        if (!relay) {
            applyUpdate(ydoc, seedState(doc2), SNAPSHOT);
            return 0;
        }
        applyUpdate(ydoc, relay.state, SNAPSHOT);
        var _l = (_a = doc2.extra) != null ? _a : {}, _relay = _l.relay, rest2 = __rest(_l, ["relay"]);
        var plain = __assign({}, doc2);
        if (Object.keys(rest2).length)
            plain.extra = rest2;
        else
            delete plain.extra;
        var saved = new Doc();
        applyUpdate(saved, relay.state);
        if (serializeList(readList(saved)) !== serializeList(plain)) {
            var before = encodeStateVector(saved);
            writeList(saved, plain, RECONCILE);
            applyUpdate(ydoc, encodeStateAsUpdate(saved, before), RECONCILE);
        }
        return relay.seq;
    }
    function serializeLive(ydoc, seq) {
        var doc2 = readList(ydoc);
        var relay = { seq: seq, state: bytesToBase64(encodeStateAsUpdate(ydoc)) };
        return serializeList(__assign(__assign({}, doc2), { extra: __assign(__assign({}, doc2.extra), { relay: relay }) }));
    }
    var bytes = function (text3) {
        var s = atob(text3), out = new Uint8Array(s.length);
        for (var i = 0; i < s.length; i++)
            out[i] = s.charCodeAt(i);
        return out;
    };
    var text2 = function (bytes2) {
        var s = "";
        for (var i = 0; i < bytes2.length; i++)
            s += String.fromCharCode(bytes2[i]);
        return btoa(s);
    };
    var encryptFile = function (plain) { return bytes(NeutrinoHost.seal(text2(plain))); };
    var decryptFile = function (sealed) {
        var plain = NeutrinoHost.open(text2(sealed));
        if (!plain)
            throw new Error("not sealed with this key");
        return bytes(plain);
    };
    var openSocket = function () {
        throw new Error("the app opens sockets");
    };
    var KIND_UPDATE = 1;
    var KIND_AWARENESS = 2;
    function toBase64(bytes2) {
        var s = "";
        for (var i = 0; i < bytes2.length; i += 32768)
            s += String.fromCharCode.apply(String, __spreadArray([], __read(bytes2.subarray(i, i + 32768)), false));
        return btoa(s);
    }
    function fromBase64(text3) {
        var s = atob(text3);
        var out = new Uint8Array(s.length);
        for (var i = 0; i < s.length; i++)
            out[i] = s.charCodeAt(i);
        return out;
    }
    function sealFrame(kind, payload, key) {
        var plain = new Uint8Array(payload.length + 1);
        plain[0] = kind;
        plain.set(payload, 1);
        return toBase64(encryptFile(plain, key));
    }
    function openFrame(kind, data, key) {
        try {
            var plain = decryptFile(fromBase64(data), key);
            return plain[0] === kind ? plain.subarray(1) : null;
        }
        catch (e) {
            return null;
        }
    }
    var BACKOFF_MS = [500, 1e3, 2e3, 5e3, 1e4, 3e4];
    var MAX_UPDATE_B64 = 14e5;
    var MAX_GAPS = 3;
    var RelayClient = (function () {
        function class_1(opts) {
            this.opts = opts;
            __publicField(this, "socket", null);
            __publicField(this, "seqValue");
            __publicField(this, "ahead", new Set());
            __publicField(this, "outbox", []);
            __publicField(this, "blocked", new Set());
            __publicField(this, "nextId", 1);
            __publicField(this, "synced", false);
            __publicField(this, "attempts", 0);
            __publicField(this, "failures", 0);
            __publicField(this, "gaps", 0);
            __publicField(this, "timer", null);
            __publicField(this, "stopped", false);
            __publicField(this, "status", "connecting");
            this.seqValue = opts.since;
            this.connect();
        }
        Object.defineProperty(class_1.prototype, "seq", {
            get: function () {
                return this.seqValue;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_1.prototype, "isLive", {
            get: function () {
                var _a;
                return this.synced && ((_a = this.socket) == null ? void 0 : _a.readyState) === 1;
            },
            enumerable: false,
            configurable: true
        });
        Object.defineProperty(class_1.prototype, "pending", {
            get: function () {
                return this.outbox.length;
            },
            enumerable: false,
            configurable: true
        });
        class_1.prototype.send = function (update) {
            var item = { id: "u".concat(this.nextId++), data: sealFrame(KIND_UPDATE, update, this.opts.key) };
            if (item.data.length > MAX_UPDATE_B64)
                return false;
            this.outbox.push(item);
            if (this.synced)
                this.write({ t: "update", id: item.id, data: item.data });
            return true;
        };
        class_1.prototype.sendAwareness = function (state) {
            if (this.synced)
                this.write({ t: "awareness", data: sealFrame(KIND_AWARENESS, state, this.opts.key) });
        };
        class_1.prototype.compact = function (through) {
            if (this.synced && through > 0)
                this.write({ t: "compact", through: through });
        };
        class_1.prototype.close = function () {
            var _a, _b;
            this.stopped = true;
            if (this.timer !== null)
                ((_a = this.opts.clearTimer) != null ? _a : clearTimeout)(this.timer);
            (_b = this.socket) == null ? void 0 : _b.close();
            this.socket = null;
            this.setStatus("closed");
        };
        class_1.prototype.setStatus = function (status) {
            var _a, _b;
            if (this.status === status)
                return;
            this.status = status;
            (_b = (_a = this.opts).onStatus) == null ? void 0 : _b.call(_a, status);
        };
        class_1.prototype.write = function (msg) {
            var _a;
            if (((_a = this.socket) == null ? void 0 : _a.readyState) === 1)
                this.socket.send(JSON.stringify(msg));
        };
        class_1.prototype.connect = function () {
            var _this = this;
            var _a;
            if (this.stopped)
                return;
            this.synced = false;
            this.setStatus(this.attempts === 0 ? "connecting" : "offline");
            var url = this.opts.url();
            if (!url) {
                this.reconnectLater();
                return;
            }
            var socket = ((_a = this.opts.createSocket) != null ? _a : function (u) { return openSocket(u); })(url);
            this.socket = socket;
            socket.onopen = function () { return _this.hello(); };
            socket.onmessage = function (ev) {
                if (typeof ev.data === "string")
                    void _this.receive(ev.data);
            };
            socket.onclose = function (ev) {
                var _a2, _b;
                if (_this.socket !== socket)
                    return;
                _this.socket = null;
                _this.synced = false;
                if (ev.code === 1008 || ev.code >= 4e3 && ev.code < 5e3) {
                    _this.stopped = true;
                    _this.setStatus("closed");
                    (_b = (_a2 = _this.opts).onRefused) == null ? void 0 : _b.call(_a2, ev.reason || "The live connection was closed.");
                    return;
                }
                _this.reconnectLater();
            };
        };
        class_1.prototype.hello = function () {
            var epoch = this.opts.epoch;
            this.write(__assign({ t: "hello", since: this.seqValue }, epoch === void 0 ? {} : { epoch: epoch }));
        };
        class_1.prototype.superseded = function () {
            var _a, _b;
            this.close();
            (_b = (_a = this.opts).onSuperseded) == null ? void 0 : _b.call(_a);
        };
        class_1.prototype.reconnectLater = function () {
            var _this = this;
            var _a;
            if (this.stopped)
                return;
            this.setStatus("offline");
            var delay = BACKOFF_MS[Math.min(Math.max(this.attempts, this.failures), BACKOFF_MS.length - 1)];
            this.attempts++;
            this.timer = ((_a = this.opts.setTimer) != null ? _a : setTimeout)(function () {
                _this.timer = null;
                _this.connect();
            }, delay);
        };
        class_1.prototype.retryLater = function () {
            this.failures++;
            var socket = this.socket;
            this.socket = null;
            this.synced = false;
            socket == null ? void 0 : socket.close();
            this.reconnectLater();
        };
        class_1.prototype.hold = function (seq) {
            if (seq <= this.seqValue)
                return;
            this.ahead.add(seq);
            while (this.ahead.has(this.seqValue + 1)) {
                this.seqValue++;
                this.ahead.delete(this.seqValue);
            }
        };
        class_1.prototype.apply = function (data, from2) {
            var update = openFrame(KIND_UPDATE, data, this.opts.key);
            if (update)
                this.opts.onUpdate(update, from2);
        };
        class_1.prototype.receive = function (text3) {
            return __awaiter(this, void 0, void 0, function () {
                var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, msg, _l, _m, _p, u, _q, _s, p, _u, _v, p, socket, snapshotSeq, e_24, state;
                var e_25, _w, e_26, _x, e_27, _y;
                return __generator(this, function (_z) {
                    switch (_z.label) {
                        case 0:
                            try {
                                msg = JSON.parse(text3);
                            }
                            catch (e) {
                                return [2];
                            }
                            _l = msg.t;
                            switch (_l) {
                                case "sync": return [3, 1];
                                case "compacted": return [3, 2];
                                case "gap": return [3, 3];
                                case "update": return [3, 8];
                                case "ack": return [3, 9];
                                case "awareness": return [3, 10];
                                case "epoch": return [3, 11];
                                case "error": return [3, 12];
                            }
                            return [3, 13];
                        case 1:
                            {
                                try {
                                    for (_m = __values(msg.updates), _p = _m.next(); !_p.done; _p = _m.next()) {
                                        u = _p.value;
                                        if (u.seq > this.seqValue)
                                            this.apply(u.data, u.from);
                                    }
                                }
                                catch (e_25_1) { e_25 = { error: e_25_1 }; }
                                finally {
                                    try {
                                        if (_p && !_p.done && (_w = _m.return)) _w.call(_m);
                                    }
                                    finally { if (e_25) throw e_25.error; }
                                }
                                this.ahead.clear();
                                this.seqValue = Math.max(this.seqValue, msg.head);
                                this.synced = true;
                                this.attempts = 0;
                                this.gaps = 0;
                                this.setStatus("live");
                                this.blocked.clear();
                                try {
                                    for (_q = __values(this.outbox), _s = _q.next(); !_s.done; _s = _q.next()) {
                                        p = _s.value;
                                        this.write({ t: "update", id: p.id, data: p.data });
                                    }
                                }
                                catch (e_26_1) { e_26 = { error: e_26_1 }; }
                                finally {
                                    try {
                                        if (_s && !_s.done && (_x = _q.return)) _x.call(_q);
                                    }
                                    finally { if (e_26) throw e_26.error; }
                                }
                                return [2];
                            }
                            _z.label = 2;
                        case 2:
                            try {
                                for (_u = __values(this.outbox), _v = _u.next(); !_v.done; _v = _u.next()) {
                                    p = _v.value;
                                    if (this.blocked.delete(p.id))
                                        this.write({ t: "update", id: p.id, data: p.data });
                                }
                            }
                            catch (e_27_1) { e_27 = { error: e_27_1 }; }
                            finally {
                                try {
                                    if (_v && !_v.done && (_y = _u.return)) _y.call(_u);
                                }
                                finally { if (e_27) throw e_27.error; }
                            }
                            return [2];
                        case 3:
                            this.gaps++;
                            if (this.gaps > MAX_GAPS) {
                                this.close();
                                (_c = (_b = this.opts).onRefused) == null ? void 0 : _c.call(_b, "The live copy could not be brought up to date. Reload the ".concat((_a = this.opts.noun) != null ? _a : "list", "."));
                                return [2];
                            }
                            socket = this.socket;
                            snapshotSeq = void 0;
                            _z.label = 4;
                        case 4:
                            _z.trys.push([4, 6, , 7]);
                            return [4, this.opts.onGap()];
                        case 5:
                            snapshotSeq = _z.sent();
                            return [3, 7];
                        case 6:
                            e_24 = _z.sent();
                            if (this.socket === socket && !this.stopped)
                                this.retryLater();
                            return [2];
                        case 7:
                            if (this.socket !== socket || this.stopped)
                                return [2];
                            this.seqValue = Math.max(snapshotSeq, msg.compactedThrough);
                            this.ahead.clear();
                            this.hello();
                            return [2];
                        case 8:
                            this.apply(msg.data, msg.from);
                            this.hold(msg.seq);
                            return [2];
                        case 9:
                            {
                                this.failures = 0;
                                this.outbox = this.outbox.filter(function (p) { return p.id !== msg.id; });
                                this.hold(msg.seq);
                                return [2];
                            }
                            _z.label = 10;
                        case 10:
                            {
                                state = openFrame(KIND_AWARENESS, msg.data, this.opts.key);
                                if (state)
                                    (_e = (_d = this.opts).onAwareness) == null ? void 0 : _e.call(_d, msg.conn, msg.from, state);
                                return [2];
                            }
                            _z.label = 11;
                        case 11:
                            this.superseded();
                            return [2];
                        case 12:
                            if (msg.code === "BAD_EPOCH") {
                                this.superseded();
                                return [2];
                            }
                            if (msg.code === "INTERNAL" || msg.code === "WRONG_EPOCH") {
                                this.retryLater();
                                return [2];
                            }
                            if (msg.code === "LOG_FULL") {
                                if (typeof msg.id === "string")
                                    this.blocked.add(msg.id);
                                (_g = (_f = this.opts).onLogFull) == null ? void 0 : _g.call(_f);
                            }
                            else if (msg.id) {
                                this.outbox = this.outbox.filter(function (p) { return p.id !== msg.id; });
                            }
                            if (msg.code === "FORBIDDEN")
                                (_j = (_i = this.opts).onRefused) == null ? void 0 : _j.call(_i, "You can view this ".concat((_h = this.opts.noun) != null ? _h : "list", " but not edit it."));
                            return [2];
                        case 13: return [2];
                    }
                });
            });
        };
        return class_1;
    }());
    function relayUrl(fileId) {
        return "/api/v1/relay/".concat(encodeURIComponent(fileId));
    }
    var SAVE_DELAY = 800;
    var KEEP_DELAY = 300;
    var MERGE_DELAY = 250;
    var HISTORY_DELAY = 500;
    var RETRY_MS = [1e3, 2e3, 5e3, 15e3, 3e4, 6e4];
    var PRESENCE_INTERVAL = 2e4;
    var PRESENCE_EXPIRY = 45e3;
    var SYNC_WAIT = 15e3;
    var PhoneSocket = (function () {
        function PhoneSocket(id2, post) {
            this.id = id2;
            this.post = post;
            __publicField(this, "readyState", 0);
            __publicField(this, "onopen", null);
            __publicField(this, "onmessage", null);
            __publicField(this, "onclose", null);
        }
        PhoneSocket.prototype.send = function (text3) {
            this.post({ t: "send", socket: this.id, text: text3 });
        };
        PhoneSocket.prototype.close = function () {
            if (this.readyState === 3)
                return;
            this.readyState = 3;
            this.post({ t: "disconnect", socket: this.id });
        };
        return PhoneSocket;
    }());
    var PhoneSession = (function () {
        function class_2(config, send) {
            var _this = this;
            this.config = config;
            this.send = send;
            __publicField(this, "stale", true);
            __publicField(this, "ydoc", new Doc());
            __publicField(this, "undo", this.watch());
            __publicField(this, "doc", createList());
            __publicField(this, "content", "none");
            __publicField(this, "canEdit", true);
            __publicField(this, "dirty", false);
            __publicField(this, "saving", null);
            __publicField(this, "contentVersion", 0);
            __publicField(this, "storedSeq", 0);
            __publicField(this, "loaded", false);
            __publicField(this, "failures", 0);
            __publicField(this, "loading", false);
            __publicField(this, "gaps", []);
            __publicField(this, "relay", null);
            __publicField(this, "live", "connecting");
            __publicField(this, "sockets", new Map());
            __publicField(this, "timers", new Map());
            __publicField(this, "retries", new Set());
            __publicField(this, "nextId", 1);
            __publicField(this, "keepTimer", 0);
            __publicField(this, "saveTimer", 0);
            __publicField(this, "peers", new Map());
            __publicField(this, "focus", null);
            __publicField(this, "notices", new Set());
            __publicField(this, "closing", false);
            __publicField(this, "closed", false);
            __publicField(this, "syncExpired", false);
            __publicField(this, "sentList", null);
            __publicField(this, "sentState", "");
            var local = config.local;
            if (local && parseList(local.body)) {
                loadSnapshot(this.ydoc, local.body);
                this.dirty = local.dirty;
                this.content = "ready";
                this.undo.clear();
            }
            if (config.sync)
                this.after(SYNC_WAIT, function () {
                    _this.syncExpired = true;
                });
            this.load();
            this.show();
        }
        class_2.prototype.handle = function (event2) {
            if (this.closed)
                return;
            this.take(event2);
            this.show();
        };
        class_2.prototype.settled = function () {
            if (!this.closed)
                this.show();
        };
        class_2.prototype.take = function (event2) {
            var e_28, _l;
            var _a, _b, _c, _d;
            switch (event2.t) {
                case "edit":
                    return this.edit(event2.edit);
                case "loaded":
                    return this.mergeStored(event2);
                case "loadFailed":
                    return this.loadFailed(event2.reason);
                case "saved":
                    return this.saved(event2.contentVersion);
                case "saveFailed":
                    return this.saveFailed(event2.reason);
                case "socketOpen": {
                    var socket = this.sockets.get(event2.socket);
                    if ((socket == null ? void 0 : socket.readyState) === 0) {
                        socket.readyState = 1;
                        (_a = socket.onopen) == null ? void 0 : _a.call(socket);
                    }
                    return;
                }
                case "socketText":
                    return (_c = (_b = this.sockets.get(event2.socket)) == null ? void 0 : _b.onmessage) == null ? void 0 : _c.call(_b, { data: event2.text });
                case "socketClosed": {
                    var socket = this.sockets.get(event2.socket);
                    this.sockets.delete(event2.socket);
                    if (!socket || socket.readyState === 3)
                        return;
                    socket.readyState = 3;
                    (_d = socket.onclose) == null ? void 0 : _d.call(socket, event2);
                    return;
                }
                case "timer":
                    return this.fire(event2.id);
                case "focus":
                    this.focus = event2.item;
                    return this.announce();
                case "online":
                    this.failures = 0;
                    try {
                        for (var _m = __values(Array.from(this.retries)), _p = _m.next(); !_p.done; _p = _m.next()) {
                            var id2 = _p.value;
                            this.fire(id2);
                        }
                    }
                    catch (e_28_1) { e_28 = { error: e_28_1 }; }
                    finally {
                        try {
                            if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                        }
                        finally { if (e_28) throw e_28.error; }
                    }
                    return;
                case "pause":
                    this.keep();
                    return this.save();
                case "close":
                    if (this.closing)
                        return;
                    this.closing = true;
                    this.keep();
                    this.save();
                    return;
                default:
            }
        };
        class_2.prototype.edit = function (edit) {
            if (!this.canEdit || this.content !== "ready")
                return;
            if (edit.op === "undo")
                this.undo.undo();
            else if (edit.op === "redo")
                this.undo.redo();
            else
                writeList(this.ydoc, this.changed(readList(this.ydoc, this.doc), edit), LOCAL);
        };
        class_2.prototype.changed = function (doc2, edit) {
            var _a;
            var _l = this.config.me, id2 = _l.id, name = _l.name;
            var by = id2 ? __assign({ userId: id2 }, name ? { name: name } : {}) : void 0;
            switch (edit.op) {
                case "add":
                    return insertItem(doc2, createItem(edit.fields), edit.after);
                case "update": {
                    var fields = Object.fromEntries(Object.entries(edit.fields).map(function (_l) {
                        var _m = __read(_l, 2), k = _m[0], v = _m[1];
                        return [k, v != null ? v : void 0];
                    }));
                    if ("name" in fields)
                        (_a = fields.name) != null ? _a : fields.name = "";
                    return updateItem(doc2, edit.item, fields);
                }
                case "remove":
                    return removeItem(doc2, edit.item);
                case "move": {
                    var others = doc2.items.filter(function (i) { return i.id !== edit.item; });
                    var at = edit.before === null ? -1 : others.findIndex(function (i) { return i.id === edit.before; });
                    return moveItem(doc2, edit.item, at < 0 ? others.length : at);
                }
                case "complete":
                    return setCompleted(doc2, edit.item, edit.done, by);
                case "place":
                    return placeCard(doc2, edit.item, edit.column, edit.before, by);
                case "settings": {
                    var settings = __assign({}, edit.settings);
                    if (settings.icon === null || settings.icon === "")
                        settings.icon = void 0;
                    return updateSettings(doc2, settings);
                }
                default:
                    return doc2;
            }
        };
        class_2.prototype.watch = function () {
            var _this = this;
            var ydoc = this.ydoc;
            this.stale = true;
            ydoc.on("update", function (update, origin) {
                var _a;
                if (_this.ydoc !== ydoc)
                    return;
                _this.stale = true;
                if (origin === REMOTE || origin === SNAPSHOT) {
                    _this.keepSoon();
                    return;
                }
                if (!_this.canEdit)
                    return;
                _this.dirty = true;
                (_a = _this.relay) == null ? void 0 : _a.send(update);
                _this.keepSoon();
                _this.saveSoon(SAVE_DELAY);
            });
            return new UndoManager([ydoc.getMap("meta"), ydoc.getMap("settings"), ydoc.getMap("frontMatter"), ydoc.getMap("items")], { trackedOrigins: new Set([LOCAL]), captureTimeout: HISTORY_DELAY });
        };
        class_2.prototype.load = function () {
            if (this.loading)
                return;
            this.loading = true;
            this.send({ t: "load" });
        };
        class_2.prototype.mergeStored = function (_l) {
            var e_29, _m;
            var body = _l.body, contentVersion = _l.contentVersion, canEdit = _l.canEdit;
            this.loading = false;
            this.failures = 0;
            if (body && !parseList(body)) {
                if (this.content === "none")
                    this.content = "unreadable";
                else
                    this.notice("The stored list can\u2019t be read. Your changes are kept on this phone.");
                this.rejectGaps();
                return;
            }
            var first = !this.loaded;
            this.canEdit = canEdit;
            this.contentVersion = contentVersion;
            if (first && !this.dirty) {
                this.ydoc = new Doc();
                this.undo = this.watch();
            }
            var stored = new Doc();
            if (body) {
                this.storedSeq = Math.max(this.storedSeq, loadSnapshot(stored, body));
                loadSnapshot(this.ydoc, body);
            }
            else {
                applyUpdate(stored, seedState(createList()), SNAPSHOT);
                applyUpdate(this.ydoc, seedState(createList()), SNAPSHOT);
                this.dirty = canEdit;
            }
            if (!canEdit && this.dirty) {
                this.dirty = false;
                this.notice("You can view this list but not edit it.");
            }
            this.loaded = true;
            this.content = "ready";
            this.keepSoon();
            if (first) {
                this.connect();
                if (this.dirty)
                    this.relay.send(encodeStateAsUpdate(this.ydoc, encodeStateVector(stored)));
            }
            try {
                for (var _p = __values(this.gaps.splice(0)), _q = _p.next(); !_q.done; _q = _p.next()) {
                    var resolve = _q.value.resolve;
                    resolve(this.storedSeq);
                }
            }
            catch (e_29_1) { e_29 = { error: e_29_1 }; }
            finally {
                try {
                    if (_q && !_q.done && (_m = _p.return)) _m.call(_p);
                }
                finally { if (e_29) throw e_29.error; }
            }
            if (this.dirty)
                this.saveSoon(MERGE_DELAY);
        };
        class_2.prototype.loadFailed = function (reason) {
            var _this = this;
            this.loading = false;
            this.rejectGaps();
            if (reason === "offline") {
                this.retry(function () {
                    if (!_this.loaded || _this.dirty)
                        _this.load();
                });
            }
            else if (reason === "gone" || this.content === "none") {
                this.content = reason;
                if (reason === "gone")
                    this.dirty = false;
            }
            if (reason !== "offline")
                this.leaveIfClosing();
        };
        class_2.prototype.rejectGaps = function () {
            var e_30, _l;
            try {
                for (var _m = __values(this.gaps.splice(0)), _p = _m.next(); !_p.done; _p = _m.next()) {
                    var reject = _p.value.reject;
                    reject(new Error("not loaded"));
                }
            }
            catch (e_30_1) { e_30 = { error: e_30_1 }; }
            finally {
                try {
                    if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                }
                finally { if (e_30) throw e_30.error; }
            }
        };
        class_2.prototype.save = function () {
            var _a, _b;
            if (!this.dirty || !this.loaded || this.saving || !this.canEdit)
                return;
            this.dirty = false;
            var seq = Math.max((_b = (_a = this.relay) == null ? void 0 : _a.seq) != null ? _b : 0, this.storedSeq);
            this.saving = { seq: seq };
            var body = serializeLive(this.ydoc, seq);
            this.send({ t: "save", body: body, contentVersion: this.contentVersion, text: extractListText(body) });
        };
        class_2.prototype.saved = function (contentVersion) {
            var _a;
            if (!this.saving)
                return;
            var seq = this.saving.seq;
            this.saving = null;
            this.failures = 0;
            this.contentVersion = contentVersion;
            this.storedSeq = seq;
            (_a = this.relay) == null ? void 0 : _a.compact(seq);
            this.keep();
            if (this.dirty)
                this.saveSoon(SAVE_DELAY);
        };
        class_2.prototype.saveFailed = function (reason) {
            var _this = this;
            this.saving = null;
            this.dirty = true;
            if (reason === "conflict")
                this.load();
            else if (reason === "offline")
                this.retry(function () { return _this.save(); });
            else if (reason === "gone") {
                this.content = "gone";
                this.dirty = false;
            }
            else {
                this.canEdit = false;
                this.dirty = false;
                this.notice("You can view this list but not edit it.");
            }
            this.keep();
        };
        class_2.prototype.saveSoon = function (ms) {
            var _this = this;
            this.cancel(this.saveTimer);
            this.saveTimer = this.after(ms, function () {
                _this.saveTimer = 0;
                if (_this.saving)
                    _this.saveSoon(MERGE_DELAY);
                else
                    _this.save();
            });
        };
        class_2.prototype.keepSoon = function () {
            var _this = this;
            if (!this.keepTimer)
                this.keepTimer = this.after(KEEP_DELAY, function () { return _this.keep(); });
        };
        class_2.prototype.keep = function () {
            var _a, _b;
            this.cancel(this.keepTimer);
            this.keepTimer = 0;
            if (this.content !== "ready")
                return;
            this.send({
                t: "keep",
                body: serializeLive(this.ydoc, Math.max((_b = (_a = this.relay) == null ? void 0 : _a.seq) != null ? _b : 0, this.storedSeq)),
                dirty: this.dirty || this.saving !== null
            });
        };
        class_2.prototype.connect = function () {
            var _this = this;
            this.relay = new RelayClient({
                url: function () { return relayUrl(_this.config.id); },
                since: this.storedSeq,
                key: new Uint8Array(0),
                onUpdate: function (update) { return applyUpdate(_this.ydoc, update, REMOTE); },
                onAwareness: function (conn, from2, bytes2) { return _this.heard(conn, from2, bytes2); },
                onGap: function () { return new Promise(function (resolve, reject) {
                    _this.gaps.push({ resolve: resolve, reject: reject });
                    _this.load();
                }); },
                onStatus: function (status) {
                    _this.live = status;
                    if (status === "live")
                        _this.announce();
                    else if (status !== "connecting")
                        _this.peers.clear();
                },
                onLogFull: function () {
                    _this.dirty = true;
                    _this.save();
                },
                onRefused: function (reason) { return _this.notice(reason); },
                createSocket: function (path) {
                    var socket = new PhoneSocket(_this.nextId++, function (c) { return _this.send(c); });
                    _this.sockets.set(socket.id, socket);
                    _this.send({ t: "connect", socket: socket.id, path: path });
                    return socket;
                },
                setTimer: function (fn, ms) { return _this.after(ms, fn, true); },
                clearTimer: function (id2) { return _this.cancel(id2); }
            });
            this.beat();
        };
        class_2.prototype.beat = function () {
            var _this = this;
            this.after(PRESENCE_INTERVAL, function () {
                var e_31, _l;
                var cutoff = Date.now() - PRESENCE_EXPIRY;
                try {
                    for (var _m = __values(Array.from(_this.peers)), _p = _m.next(); !_p.done; _p = _m.next()) {
                        var _q = __read(_p.value, 2), conn = _q[0], p = _q[1];
                        if (p.seenAt < cutoff)
                            _this.peers.delete(conn);
                    }
                }
                catch (e_31_1) { e_31 = { error: e_31_1 }; }
                finally {
                    try {
                        if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                    }
                    finally { if (e_31) throw e_31.error; }
                }
                _this.announce();
                _this.beat();
            });
        };
        class_2.prototype.announce = function (gone) {
            if (gone === void 0) { gone = false; }
            var _a;
            if (this.config.sync)
                return;
            var me = { userId: this.config.me.id, name: this.config.me.name || "Someone", focus: this.focus, gone: gone };
            (_a = this.relay) == null ? void 0 : _a.sendAwareness(toUtf8(JSON.stringify(me)));
        };
        class_2.prototype.heard = function (conn, from2, bytes2) {
            var state;
            try {
                state = JSON.parse(fromUtf8(bytes2));
            }
            catch (e) {
                return;
            }
            if (state.gone) {
                this.peers.delete(conn);
                return;
            }
            if (!this.peers.has(conn))
                this.announce();
            this.peers.set(conn, {
                conn: conn,
                userId: from2,
                name: typeof state.name === "string" ? state.name : "Someone",
                focus: typeof state.focus === "string" ? state.focus : null,
                seenAt: Date.now()
            });
        };
        class_2.prototype.after = function (ms, run, isRetry) {
            if (isRetry === void 0) { isRetry = false; }
            var id2 = this.nextId++;
            this.timers.set(id2, run);
            if (isRetry)
                this.retries.add(id2);
            this.send({ t: "timer", id: id2, ms: ms });
            return id2;
        };
        class_2.prototype.cancel = function (id2) {
            this.retries.delete(id2);
            if (this.timers.delete(id2))
                this.send({ t: "cancelTimer", id: id2 });
        };
        class_2.prototype.fire = function (id2) {
            var run = this.timers.get(id2);
            this.cancel(id2);
            run == null ? void 0 : run();
        };
        class_2.prototype.retry = function (run) {
            this.after(RETRY_MS[Math.min(this.failures++, RETRY_MS.length - 1)], run, true);
        };
        class_2.prototype.notice = function (text3) {
            if (this.notices.has(text3))
                return;
            this.notices.add(text3);
            this.send({ t: "notice", text: text3 });
        };
        class_2.prototype.show = function () {
            if (this.content === "ready" && this.stale) {
                this.stale = false;
                this.doc = readList(this.ydoc, this.doc);
                if (this.doc !== this.sentList) {
                    this.sentList = this.doc;
                    var _l = this.doc, _extra = _l.extra, list = __rest(_l, ["extra"]);
                    this.send({ t: "list", list: list, visible: visibleItems(this.doc).map(function (i) { return i.id; }) });
                }
            }
            var state = {
                content: this.content,
                saved: this.saving ? "saving" : this.dirty ? "device" : "saved",
                live: this.live,
                canEdit: this.canEdit && this.content === "ready",
                canUndo: this.canEdit && this.undo.canUndo(),
                canRedo: this.canEdit && this.undo.canRedo(),
                peers: Array.from(this.peers.values(), function (_l) {
                    var _seen = _l.seenAt, p = __rest(_l, ["seenAt"]);
                    return p;
                })
            };
            var text3 = JSON.stringify(state);
            if (text3 !== this.sentState) {
                this.sentState = text3;
                this.send({ t: "state", state: state });
            }
            if (this.config.sync) {
                var sent = !this.dirty && !this.saving && this.loaded && this.relay.isLive && this.relay.pending === 0;
                if (sent || this.syncExpired || this.content !== "ready" && this.content !== "none")
                    this.closing = true;
            }
            this.leaveIfClosing();
        };
        class_2.prototype.leaveIfClosing = function () {
            var e_32, _l;
            var _a;
            if (!this.closing || this.closed || this.saving)
                return;
            this.closed = true;
            this.announce(true);
            (_a = this.relay) == null ? void 0 : _a.close();
            try {
                for (var _m = __values(Array.from(this.timers.keys())), _p = _m.next(); !_p.done; _p = _m.next()) {
                    var id2 = _p.value;
                    this.cancel(id2);
                }
            }
            catch (e_32_1) { e_32 = { error: e_32_1 }; }
            finally {
                try {
                    if (_p && !_p.done && (_l = _m.return)) _l.call(_m);
                }
                finally { if (e_32) throw e_32.error; }
            }
            this.send({ t: "closed", dirty: this.dirty });
        };
        return class_2;
    }());
    var toUtf8 = function (text3) {
        var s = unescape(encodeURIComponent(text3));
        var out = new Uint8Array(s.length);
        for (var i = 0; i < s.length; i++)
            out[i] = s.charCodeAt(i);
        return out;
    };
    var fromUtf8 = function (bytes2) {
        var s = "";
        for (var i = 0; i < bytes2.length; i++)
            s += String.fromCharCode(bytes2[i]);
        return decodeURIComponent(escape(s));
    };
    var session;
    var commands = [];
    var taken = function () {
        var out = commands;
        commands = [];
        return JSON.stringify(out);
    };
    function start(config) {
        session = new PhoneSession(JSON.parse(config), function (command) {
            commands.push(command);
        });
        return taken();
    }
    function event(json) {
        session.handle(JSON.parse(json));
        return taken();
    }
    function rest() {
        session.settled();
        return taken();
    }
    return __toCommonJS(phoneEngine_exports);
})();
