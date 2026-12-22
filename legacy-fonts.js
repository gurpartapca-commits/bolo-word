/* Converter for text typed in old (pre-Unicode) Punjabi fonts: AnmolLipi/GurbaniAkhar and fonts sharing
   their keyboard, Asees, Joy, AnandpurSahib, Satluj, SONY.
   From @atthebunga/gurmukhi-legacy 0.1.0 by Himmat Singh Khalsa (https://github.com/thehimmat/gurmukhi-input), MIT licence:

   MIT License
   
   Copyright (c) 2026 Himmat Singh Khalsa
   
   Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights
   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   copies of the Software, and to permit persons to whom the Software is
   furnished to do so, subject to the following conditions:
   
   The above copyright notice and this permission notice shall be included in all
   copies or substantial portions of the Software.
   
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   SOFTWARE.

   Loaded by Bolo only when you paste text that looks like an old font. Exposes window.BoloLegacy. */
(function () {
var module = { exports: {} }, exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ENCODINGS: () => ENCODINGS,
  LAYOUTS: () => LAYOUTS,
  convert: () => convert,
  encodingForFont: () => encodingForFont,
  fromUnicode: () => fromUnicode,
  getLayout: () => getLayout,
  toUnicode: () => toUnicode
});
module.exports = __toCommonJS(index_exports);

// src/layouts.data.ts
var LAYOUT_DATA = {
  "anmollipi": {
    "name": "anmollipi",
    "label": "AnmolLipi / GurbaniAkhar",
    "keys": {
      "a": "\u0A73",
      "A": "\u0A05",
      "e": "\u0A72",
      "w": "\u0A3E",
      "i": "\u0A3F",
      "I": "\u0A40",
      "u": "\u0A41",
      "\xFC": "\u0A41",
      "U": "\u0A42",
      "\xA8": "\u0A42",
      "y": "\u0A47",
      "Y": "\u0A48",
      "o": "\u0A4B",
      "O": "\u0A4C",
      "M": "\u0A70",
      "\xB5": "\u0A70",
      "\u03BC": "\u0A70",
      "N": "\u0A02",
      "\u02C6": "\u0A02",
      "\xE6": "\u0A3C",
      "\xDA": "\u0A03",
      "\xA1": "\u0A74",
      "<": "\xC5",
      "\xC5": "\xC5",
      ">": "\xC6",
      "\xC6": "\xC6",
      "s": "\u0A38",
      "h": "\u0A39",
      "k": "\u0A15",
      "K": "\u0A16",
      "g": "\u0A17",
      "G": "\u0A18",
      "|": "\u0A19",
      "c": "\u0A1A",
      "C": "\u0A1B",
      "j": "\u0A1C",
      "J": "\u0A1D",
      "\\": "\u0A1E",
      "t": "\u0A1F",
      "T": "\u0A20",
      "f": "\u0A21",
      "F": "\u0A22",
      "x": "\u0A23",
      "q": "\u0A24",
      "Q": "\u0A25",
      "d": "\u0A26",
      "D": "\u0A27",
      "n": "\u0A28",
      "p": "\u0A2A",
      "P": "\u0A2B",
      "b": "\u0A2C",
      "B": "\u0A2D",
      "m": "\u0A2E",
      "X": "\u0A2F",
      "r": "\u0A30",
      "l": "\u0A32",
      "v": "\u0A35",
      "V": "\u0A5C",
      "`": "\u0A71",
      "~": "\u0A71",
      "@": "\u0A51",
      "\xD8": "",
      "\xA4": "\u0A74",
      "0": "\u0A66",
      "1": "\u0A67",
      "2": "\u0A68",
      "3": "\u0A69",
      "4": "\u0A6A",
      "5": "\u0A6B",
      "6": "\u0A6C",
      "7": "\u0A6D",
      "8": "\u0A6E",
      "9": "\u0A6F",
      " ": " ",
      "\n": "\n",
      "L": "\u0A32\u0A3C",
      "S": "\u0A38\u0A3C",
      "z": "\u0A1C\u0A3C",
      "Z": "\u0A17\u0A3C",
      "^": "\u0A16\u0A3C",
      "&": "\u0A2B\u0A3C",
      "E": "\u0A13",
      "H": "\u0A4D\u0A39",
      "\u2020": "\u0A4D\u0A1F",
      "\u02DC": "\u0A4D\u0A28",
      "\u0153": "\u0A4D\u0A24",
      "R": "\u0A4D\u0A30",
      "\xCE": "\u0A4D\u0A2F",
      "\xB4": "\u0A75",
      "\xCF": "\u0A75",
      "\xCD": "\u0A4D\u0A35",
      "\xE7": "\u0A4D\u0A1A",
      "\xAE": "\u0A4D\u0A30"
    },
    "combos": [
      [
        "<>",
        "\u0A74"
      ],
      [
        "\xC5\xC6",
        "\u0A74"
      ],
      [
        "[]",
        "\u0965"
      ],
      [
        "]",
        "\u0965"
      ],
      [
        "[",
        "\u0964"
      ],
      [
        "W",
        "\u0A3E\u0A02"
      ],
      [
        "`N",
        "\u0A01"
      ],
      [
        "`\u02C6",
        "\u0A01"
      ],
      [
        "~N",
        "\u0A01"
      ],
      [
        "~\u02C6",
        "\u0A01"
      ],
      [
        "\u0192",
        "\u0A28\u0A42\u0A70"
      ],
      [
        "Aw",
        "\u0A06"
      ],
      [
        "AW",
        "\u0A06\u0A02"
      ],
      [
        "AY",
        "\u0A10"
      ],
      [
        "AO",
        "\u0A14"
      ],
      [
        "ie",
        "\u0A07"
      ],
      [
        "eI",
        "\u0A08"
      ],
      [
        "ey",
        "\u0A0F"
      ],
      [
        "au",
        "\u0A09"
      ],
      [
        "aU",
        "\u0A0A"
      ],
      [
        "E",
        "\u0A13"
      ],
      [
        "s\xE6",
        "\u0A36"
      ],
      [
        "K\xE6",
        "\u0A59"
      ],
      [
        "g\xE6",
        "\u0A5A"
      ],
      [
        "j\xE6",
        "\u0A5B"
      ],
      [
        "P\xE6",
        "\u0A5E"
      ],
      [
        "l\xE6",
        "\u0A33"
      ],
      [
        "k\xE6",
        "\u0A15\u0A3C"
      ],
      [
        "A\xE6",
        "\u0A05\u0A3C"
      ]
    ],
    "sihari": [
      "i"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "!",
      '"',
      "'",
      "(",
      ")",
      "*",
      ",",
      "-",
      ".",
      ":",
      ";",
      "?"
    ],
    "fonts": [
      "anmollipi",
      "gurbaniakhar",
      "gurbanilipi",
      "gurbaniweb",
      "prabhki",
      "webakhar",
      "lordbold",
      "lordnormal",
      "godbold",
      "godnormal"
    ],
    "oneNasalKey": false,
    "joinDandas": false,
    "macRomanRepair": false
  },
  "asees": {
    "name": "asees",
    "label": "Asees",
    "keys": {
      "a": "\u0A3C",
      "b": "\u0A32",
      "c": "\u0A2B",
      "d": "\u0A26",
      "e": "\u0A15",
      "f": "\u0A3F",
      "g": "\u0A2A",
      "h": "\u0A40",
      "i": "\u0A1C",
      "j": "\u0A39",
      "k": "\u0A3E",
      "l": ";",
      "m": "\u0A20",
      "n": "\u0A05",
      "o": "\u0A30",
      "p": "\u0A2C",
      "q": "\u0A4D\u0A30",
      "r": "\u0A17",
      "s": "\u0A24",
      "t": "\u0A35",
      "u": "\u0A1A",
      "v": "\u0A21",
      "w": "\u0A2E",
      "x": "\u0A18",
      "y": "\u0A16",
      "z": "\u0A70",
      "A": "\u0A02",
      "B": "\u0A28",
      "C": "\u0A19",
      "D": "\u0A23",
      "E": "\u0A25",
      "F": "",
      "G": "\u0A2D",
      "H": ".",
      "I": "\u0A1C\u0A3C",
      "J": "\u0A72",
      "K": "\u0A3E\u0A02",
      "L": ":",
      "M": "\u0A1D",
      "N": "\u0A1F",
      "O": "+",
      "P": "\u0A38\u0A3C",
      "Q": "\u0A4D\u0A39",
      "R": "\u0A1E",
      "S": "\u0A1B",
      "T": "\u0A73",
      "U": "\u0A13",
      "V": "\u0A5C",
      "W": "\u0A30\u0A41",
      "X": "\u0A27",
      "Y": "\u0A22",
      "Z": "\u0A71",
      "!": "*",
      '"': "\u0A4C",
      "#": "%",
      "$": "/",
      "%": "\xD7",
      "&": "=",
      "'": "\u0A4B",
      "*": "\u2019",
      "+": "\u0A32\u0A3C",
      "-": "\u0A4D",
      ".": "\u0964",
      "/": "\u0A47",
      ":": "\u0A2F",
      ";": "\u0A38",
      "<": "?",
      "=": "\u0A4D\u0A39",
      ">": "\u0A74",
      "?": "\u0A48",
      "@": "\u201D",
      "[": "\u0A41",
      "\\": "\u0A16\u0A3C",
      "]": "\u0965",
      "^": "\u2013",
      "_": "\u0A4D\u0A35",
      "`": "!",
      "{": "\u0A42",
      "|": "\u0A2B\u0A3C",
      "}": "\u0A17\u0A3C",
      "~": "\u0A71",
      "\xA1": "\u0A74",
      "\xA4": "\u0A71",
      "\xA7": "\u0A4D\u0A39\u0A42",
      "\xA8": "\u0A42",
      "\xAB": "#",
      "\xAE": "\u0A4D\u0A30",
      "\xB5": "\u0A70",
      "\xBB": "$",
      "\xC5": "\u0A74",
      "\xC6": "\u0A74",
      "\xC7": "\u262C",
      "\xCE": "\u0A1C",
      "\xCF": "\u0A4D\u0A2F",
      "\xD2": "\u0965",
      "\xDA": "\u0A03",
      "\xE5": "\u0A74",
      "\xE7": "\u0A4D\u0A1A",
      "\xFC": "\u0A41",
      "\xF1": "\u0A67",
      "\xF2": "\u0A68",
      "\xF3": "\u0A69",
      "\xF4": "\u0A6A",
      "\xF5": "\u0A6B",
      "\xF6": "\u0A6C",
      "\xF7": "\u0A6D",
      "\xF8": "\u0A6E",
      "\xF9": "\u0A6F",
      "\xFA": "\u0A66",
      "\u0153": "\u0A4D\u0A24",
      "\u0192": "\u0A28\u0A42\u0A70",
      "\u02C6": "\u0A02",
      "\u02DC": "\u0A4D\u0A28",
      "\u03BC": "\u0A70",
      "\u2010": "\u0A4D",
      "\u2020": "\u0A4D\u0A1F",
      "\u2039": "\u0A74"
    },
    "combos": [],
    "sihari": [
      "f"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "(",
      ")",
      ",",
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "fonts": [
      "asees"
    ],
    "oneNasalKey": true,
    "joinDandas": true,
    "macRomanRepair": false
  },
  "joy": {
    "name": "joy",
    "label": "Joy",
    "keys": {
      "a": "\u0A3C",
      "b": "\u0A32",
      "c": "\u0A2B",
      "d": "\u0A26",
      "e": "\u0A15",
      "f": "\u0A3F",
      "g": "\u0A2A",
      "h": "\u0A40",
      "i": "\u0A1C",
      "j": "\u0A39",
      "k": "\u0A3E",
      "l": ";",
      "m": "\u0A20",
      "n": "\u0A05",
      "o": "\u0A30",
      "p": "\u0A2C",
      "q": "\u0A4D\u0A30",
      "r": "\u0A17",
      "s": "\u0A24",
      "t": "\u0A35",
      "u": "\u0A1A",
      "v": "\u0A21",
      "w": "\u0A2E",
      "x": "\u0A18",
      "y": "\u0A16",
      "z": "\u0A70",
      "A": "\u0A71",
      "B": "\u0A28",
      "C": "\u0A19",
      "D": "\u0A23",
      "E": "\u0A25",
      "F": "-",
      "G": "\u0A2D",
      "H": ".",
      "I": "\u0A02",
      "J": "\u0A72",
      "K": "\u0A3E\u0A02",
      "L": ":",
      "M": "\u0A1D",
      "N": "\u0A1F",
      "O": "+",
      "P": "\u0A4D\u0A35",
      "Q": "\u0A4D\u0A39",
      "R": "\u0A1E",
      "S": "\u0A1B",
      "T": "\u0A73",
      "U": "\u0A13",
      "V": "\u0A5C",
      "W": "\u0A4D\u0A30\u0A41",
      "X": "\u0A27",
      "Y": "\u0A22",
      "Z": "\u0A71",
      "!": "!",
      '"': "\u0A4C",
      "#": "\u2018",
      "$": "\u0A1C",
      "%": "\xD7",
      "&": "=",
      "'": "\u0A4B",
      "*": "'",
      "+": "\u0A48\u0A02",
      "-": "-",
      ".": "\u0964",
      "/": "\u0A47",
      ":": "\u0A2F",
      ";": "\u0A38",
      "<": "?",
      "=": "=",
      ">": "\u0A74",
      "?": "\u0A48",
      "@": '"',
      "[": "\u0A41",
      "\\": "!",
      "]": "\u0A40\u0A02",
      "^": "\u2013",
      "_": "\u0A02",
      "`": "\u0A70",
      "{": "\u0A42",
      "|": "/",
      "}": "\u0A1C\u0A3C",
      "~": "\u0A70",
      "\x80": "\u0A4D\u0A28",
      "\x81": "\u0A66",
      "\u201A": "\u0A67",
      "\u0192": "\u0A68",
      "\u201E": "\u0A69",
      "\u2026": "\u0A6A",
      "\u2020": "\u0A6B",
      "\u2021": "\u0A6C",
      "\u02C6": "\u0A6D",
      "\u2030": "\u0A6E",
      "\u0160": "\u0A6F",
      "\x8D": "\u0A47",
      "\u0152": "\u2014",
      "\u2219": "\u0A24\u0A47",
      "\xD1": "\u0A67",
      "\xA1": "\u0A38\u0A4D\u0A30",
      "\xAC": "\u0A38\u0A3C\u0A4D\u0A30",
      "\xA2": "\u0A09",
      "\xA3": "\u0A10",
      "\xA4": "\u0A15\u0A47",
      "\xA5": "\u0A16\u0A3C",
      "\xA6": "\u0A4D\u0A39\u0A4B",
      "\xA7": "\u0A41\u0A70",
      "\xA8": "\u0A42\u0A70",
      "\xA9": "\u0A4D\u0A30\u0A70",
      "\xAA": "\u2018",
      "\xAB": "\u2019",
      "\xAE": "\u0A4D\u0A39\u0A48",
      "\xAF": "\u0A4C\u0A02",
      "\xB0": "\u0A1C\u0A3C",
      "\xB1": "\u0A4D\u0A35",
      "\xB2": "\u0A24\u0A4D\u0A30",
      "\xB3": "\u0A26\u0A4D\u0A30",
      "\xB4": "\u0A39\u0A48",
      "\xB5": "\u0A38\u0A3C",
      "\xB6": "\u0A70",
      "\xB7": "\u0A24\u0A47",
      "\xB8": "\u0A4B\u0A02",
      "\xB9": "\u0A28\u0A47",
      "\xBA": "\u0A4D\u0A39\u0A47",
      "\xBB": "\u0A30\u0A42",
      "\xBC": "\xF7",
      "\xBD": "\u0A15\u0A4D\u0A30",
      "\xBE": "\u0A32\u0A3C",
      "\xBF": "-",
      "\xC0": "\u201C",
      "\xC1": "\u201D",
      "\xC2": "\u0A4D\u0A35\u0A47",
      "\xC3": "\u0A4D\u0A35\u0A48",
      "\xC4": "\u0A0F",
      "\xC5": "\u0A26\u0A47",
      "\xC6": "\u0A41\u0A71",
      "\xC7": "\u0A17\u0A3C",
      "\xC8": "\u0A74",
      "\xC9": "\u0A47\u0A02",
      "\xCA": "\u0A72\u0A48",
      "\xCB": "\u0A2A\u0A4D\u0A30",
      "\xCC": "\u0A28\u0A42\u0A70",
      "\xCD": "\u0A41\u0A70",
      "\xCE": "\u0A41\u0A70",
      "\xCF": "\u0A28\u0A3E\u0A02",
      "\xD0": "\u0A3F",
      "\xD2": "[",
      "\xD3": "]",
      "\xD4": "\u0965",
      "\xD5": "\u0A2B\u0A3C",
      "\xD6": "\u0A28\u0A48",
      "\xD7": "\u0A32\u0A47",
      "\xD8": "\u0A32\u0A48",
      "\xDD": "\u201D",
      "\xE8": "\u0A47"
    },
    "combos": [
      [
        "\xA4:",
        "\u0A4D\u0A2F"
      ]
    ],
    "sihari": [
      "f",
      "\xD0"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "(",
      ")",
      ",",
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "fonts": [
      "joy"
    ],
    "oneNasalKey": true,
    "joinDandas": true,
    "macRomanRepair": false
  },
  "anandpursahib": {
    "name": "anandpursahib",
    "label": "AnandpurSahib",
    "keys": {
      "k": "\u0A15",
      "<": "\u0A16\u0A3C",
      "g": "\u0A17",
      "G": "\u0A17\u0A3C",
      "c": "\u0A1A",
      "j": "\u0A1C",
      "J": "\u0A1C\u0A3C",
      "t": "\u0A24",
      "d": "\u0A26",
      "n": "\u0A28",
      "p": "\u0A2A",
      "f": "\u0A2B\u0A3C",
      "F": "\u0A2B\u0A3C",
      "b": "\u0A2C",
      "m": "\u0A2E",
      "y": "\u0A2F",
      "r": "\u0A30",
      "l": "\u0A32",
      "v": "\u0A35",
      "s": "\u0A38",
      "S": "\u0A38\u0A3C",
      "h": "\u0A39",
      "x": "\u0A5C",
      "a": "\u0A05",
      "A": "\u0A06",
      "X": "\u0A72",
      "P": "\u0A73",
      "_": "\u0A13",
      "i": "\u0A3F",
      ";": "\u0A3E",
      "I": "\u0A40",
      "u": "\u0A41",
      "U": "\u0A42",
      "e": "\u0A47",
      "E": "\u0A48",
      "o": "\u0A4B",
      "O": "\u0A4C",
      "M": "\u0A70",
      "\xB5": "\u0A70",
      "'": "\u0A02",
      '"': "\u0A3E\u0A02",
      "L": "\u0A71"
    },
    "combos": [],
    "sihari": [
      "i"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "(",
      ")",
      ",",
      "-",
      ".",
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9"
    ],
    "fonts": [
      "anandpursahib"
    ],
    "oneNasalKey": false,
    "joinDandas": false,
    "macRomanRepair": false
  },
  "satluj": {
    "name": "satluj",
    "label": "Satluj",
    "keys": {
      "\xD5": "\u0A15",
      "\xD6": "\u0A16",
      "\xD7": "\u0A17",
      "\xD8": "\u0A18",
      "\xD9": "\u0A19",
      "\xDA": "\u0A1A",
      "\xDB": "\u0A1B",
      "\xDC": "\u0A1C",
      "\xDE": "\u0A1D",
      "\xDF": "\u0A1E",
      "\xE0": "\u0A1F",
      "\xE1": "\u0A20",
      "\xE2": "\u0A21",
      "\xE3": "\u0A22",
      "\xE4": "\u0A23",
      "\xE5": "\u0A24",
      "\xE6": "\u0A25",
      "\xFB": "\u0A25",
      "\xE7": "\u0A26",
      "\xE8": "\u0A27",
      "\xE9": "\u0A28",
      "\xEA": "\u0A2A",
      "\xEB": "\u0A2B",
      "\xEC": "\u0A2C",
      "\xED": "\u0A2D",
      "\xEE": "\u0A2E",
      "\xEF": "\u0A2F",
      "\xF0": "\u0A30",
      "\xF1": "\u0A32",
      "\xF2": "\u0A35",
      "\xF3": "\u0A5C",
      "\xC3": "\u0A38",
      "\xD4": "\u0A39",
      "\xF4": "\u0A38\u0A3C",
      "\xF5": "\u0A16\u0A3C",
      "\xF6": "\u0A17\u0A3C",
      "\xF7": "\u0A1C\u0A3C",
      "\xF8": "\u0A2B\u0A3C",
      "\xC1": "\u0A05",
      "\xC2": "\u0A72",
      "\xC0": "\u0A73",
      "\xFA": "\u0A13",
      "\xC5": "\u0A3E",
      "\xC7": "\u0A3F",
      "\xC6": "\u0A40",
      "\xB9": "\u0A41",
      "\xB0": "\u0A41",
      "\xC8": "\u0A42",
      "\xB1": "\u0A42",
      "\xB6": "\u0A47",
      "\xCB": "\u0A48",
      "\xAF": "\u0A4B",
      "\xBD": "\u0A4C",
      "\xAA": "\u0A4C",
      "\xBF": "\u0A70",
      "\xB3": "\u0A70",
      "\xA7": "\u0A70",
      "\xBA": "\u0A02",
      "\xCD": "\u0A02",
      "\xBB": "\u0A3E\u0A02",
      "\xC4": "\u0A40\u0A02",
      "\xBE": "\u0A71",
      "\xBC": "\u0A71",
      "\xB5": "\u0A71",
      "\xCC": "\u0A4D\u0A30",
      "z": "\u0A4D\u0A30",
      "\xC9": "\u0A4D\u0A35",
      "\xDD": "\u0A4D\u0A2F",
      "\xB7": "\u0A4D\u0A39",
      "\xA9": "\u0A4D\u0A39",
      "}": "\u0A4D\u0A24",
      "|": "\u0A3C",
      "\xB4": "\u0A15\u0A4D\u0A30",
      "\xFC": "\u0A1A\u0A41",
      "\xAB": "\u0A32\u0A41",
      "\xAC": "\u0A32\u0A42",
      "\xA6": "\u0A32\u0A70",
      "\xF9": "\u0A28\u0A42\u0A70",
      "\xFE": "\u0A39\u0A48",
      "\xFD": "\u0A74",
      "\xA8": "\u0965",
      "\xCE": "",
      "\xB2": "",
      "0": "\u0A66",
      "1": "\u0A67",
      "2": "\u0A68",
      "3": "\u0A69",
      "4": "\u0A6A",
      "5": "\u0A6B",
      "6": "\u0A6C",
      "7": "\u0A6D",
      "8": "\u0A6E",
      "9": "\u0A6F"
    },
    "combos": [],
    "sihari": [
      "\xC7"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "(",
      ")",
      ",",
      "-",
      ".",
      "/",
      ":"
    ],
    "fonts": [
      "satluj"
    ],
    "oneNasalKey": false,
    "joinDandas": false,
    "macRomanRepair": true
  },
  "sony": {
    "name": "sony",
    "label": "SONY",
    "keys": {
      "w": "\u0A15",
      "t": "\u0A16",
      "e": "\u0A17",
      "z": "\u0A18",
      "y": "\u0A1A",
      "A": "\u0A1B",
      "u": "\u0A1C",
      "N": "\u0A1D",
      "B": "\u0A1F",
      "n": "\u0A20",
      "c": "\u0A21",
      "T": "\u0A22",
      "S": "\u0A23",
      "a": "\u0A24",
      "o": "\u0A25",
      "s": "\u0A26",
      "Z": "\u0A27",
      "V": "\u0A28",
      "f": "\u0A2A",
      "x": "\u0A2B",
      "W": "\u0A2C",
      "F": "\u0A2D",
      "q": "\u0A2E",
      "I": "\u0A2F",
      "\u0178": "\u0A2F",
      "i": "\u0A30",
      "v": "\u0A32",
      "r": "\u0A35",
      "C": "\u0A5C",
      "l": "\u0A38",
      "h": "\u0A39",
      "L": "\u0A38\u0A3C",
      ";": "\u0A1C\u0A3C",
      "b": "\u0A05",
      "H": "\u0A72",
      "R": "\u0A73",
      "Y": "\u0A13",
      "j": "\u0A3E",
      "J": "\u0A3E\u0A02",
      "d": "\u0A3F",
      "g": "\u0A40",
      "p": "\u0A41",
      "P": "\u0A42",
      "[": "\u0A47",
      "{": "\u0A48",
      "'": "\u0A4B",
      '"': "\u0A4C",
      ".": "\u0A70",
      ">": "\u0A70",
      "G": "\u0A02",
      "@": "\u0A02",
      ",": "\u0A71",
      "+": "\u0A4D\u0A30",
      "=": "\u0A4D\u0A30",
      "\xB4": "\u0A4D\u0A30",
      ":": "\u0A4D\u0A35",
      "\xC4": "\u0A4D\u0A2F",
      "%": "\u0A4D\u0A39",
      "\xBC": "\u0A4D\u0A39",
      "*": "\u0A15\u0A4D\u0A30",
      "O": "\u0A74",
      "m": "\u0964",
      "D": "",
      "\\": "(",
      "|": ")",
      "0": "\u0A66",
      "1": "\u0A67",
      "2": "\u0A68",
      "3": "\u0A69",
      "4": "\u0A6A",
      "5": "\u0A6B",
      "6": "\u0A6C",
      "7": "\u0A6D",
      "8": "\u0A6E",
      "9": "\u0A6F"
    },
    "combos": [],
    "sihari": [
      "d"
    ],
    "passthrough": [
      "	",
      "\n",
      "\r",
      " ",
      "!",
      "(",
      ")",
      "-"
    ],
    "fonts": [
      "sony"
    ],
    "oneNasalKey": false,
    "joinDandas": true,
    "macRomanRepair": false
  }
};
var MAC_ROMAN_HIGH = "\xC4\xC5\xC7\xC9\xD1\xD6\xDC\xE1\xE0\xE2\xE4\xE3\xE5\xE7\xE9\xE8\xEA\xEB\xED\xEC\xEE\xEF\xF1\xF3\xF2\xF4\xF6\xF5\xFA\xF9\xFB\xFC\u2020\xB0\xA2\xA3\xA7\u2022\xB6\xDF\xAE\xA9\u2122\xB4\xA8\u2260\xC6\xD8\u221E\xB1\u2264\u2265\xA5\xB5\u2202\u2211\u220F\u03C0\u222B\xAA\xBA\u03A9\xE6\xF8\xBF\xA1\xAC\u221A\u0192\u2248\u2206\xAB\xBB\u2026\xA0\xC0\xC3\xD5\u0152\u0153\u2013\u2014\u201C\u201D\u2018\u2019\xF7\u25CA\xFF\u0178\u2044\u20AC\u2039\u203A\uFB01\uFB02\u2021\xB7\u201A\u201E\u2030\xC2\xCA\xC1\xCB\xC8\xCD\xCE\xCF\xCC\xD3\xD4\uF8FF\xD2\xDA\xDB\xD9\u0131\u02C6\u02DC\xAF\u02D8\u02D9\u02DA\xB8\u02DD\u02DB\u02C7";
var CP1252_HIGH = "\u20AC\x81\u201A\u0192\u201E\u2026\u2020\u2021\u02C6\u2030\u0160\u2039\u0152\x8D\u017D\x8F\x90\u2018\u2019\u201C\u201D\u2022\u2013\u2014\u02DC\u2122\u0161\u203A\u0153\x9D\u017E\u0178\xA0\xA1\xA2\xA3\xA4\xA5\xA6\xA7\xA8\xA9\xAA\xAB\xAC\xAD\xAE\xAF\xB0\xB1\xB2\xB3\xB4\xB5\xB6\xB7\xB8\xB9\xBA\xBB\xBC\xBD\xBE\xBF\xC0\xC1\xC2\xC3\xC4\xC5\xC6\xC7\xC8\xC9\xCA\xCB\xCC\xCD\xCE\xCF\xD0\xD1\xD2\xD3\xD4\xD5\xD6\xD7\xD8\xD9\xDA\xDB\xDC\xDD\xDE\xDF\xE0\xE1\xE2\xE3\xE4\xE5\xE6\xE7\xE8\xE9\xEA\xEB\xEC\xED\xEE\xEF\xF0\xF1\xF2\xF3\xF4\xF5\xF6\xF7\xF8\xF9\xFA\xFB\xFC\xFD\xFE\xFF";

// src/convert.ts
var ENCODINGS = ["anmollipi", "asees", "joy", "anandpursahib", "satluj", "sony"];
function toLayout(d) {
  return __spreadProps(__spreadValues({}, d), {
    name: d.name,
    combos: d.combos.map(([k, v]) => [k, v]),
    sihari: new Set(d.sihari),
    passthrough: new Set(d.passthrough)
  });
}
var LAYOUTS = Object.fromEntries(
  ENCODINGS.map((e) => [e, toLayout(LAYOUT_DATA[e])])
);
var COMPOSE = [
  ["\u0A05\u0A3E", "\u0A06"],
  ["\u0A05\u0A48", "\u0A10"],
  ["\u0A05\u0A4C", "\u0A14"],
  ["\u0A72\u0A3F", "\u0A07"],
  ["\u0A72\u0A40", "\u0A08"],
  ["\u0A72\u0A47", "\u0A0F"],
  ["\u0A73\u0A41", "\u0A09"],
  ["\u0A73\u0A42", "\u0A0A"],
  ["\u0A73\u0A4B", "\u0A13"],
  ["\u0A09\u0A42", "\u0A0A"]
];
var SIGN_FIRST = /([ੰਂੱ])([ੁੂ])/g;
var BINDI_AFTER = new RegExp("(?<=[\u0A3E\u0A40\u0A47\u0A48\u0A4B\u0A4C\u0A06\u0A08\u0A0F\u0A10\u0A13\u0A14])\u0A70", "g");
var JOINS = /* @__PURE__ */ new Set(["\u0A3C", "\u0A4D", "\u0A75", "\u0A51"]);
var OVERLAID = [["\u0A41\u0A42", "\u0A42"], ["\u0A42\u0A41", "\u0A42"], ["\u0A02\u0A02", "\u0A02"], ["\u0A70\u0A70", "\u0A70"]];
var CP1252_SET = new Set(CP1252_HIGH);
var MAC_ONLY = new Set([...MAC_ROMAN_HIGH].filter((c) => !CP1252_SET.has(c)));
function macRomanToWindows(line) {
  return [...line].map((c) => {
    const cp = c.codePointAt(0);
    if (cp < 128) return c;
    const byte = MAC_ROMAN_HIGH.indexOf(c);
    return byte === -1 ? c : CP1252_HIGH[byte];
  }).join("");
}
function isClusterBase(u) {
  const c = u[0];
  const cp = c.codePointAt(0);
  return cp >= 2581 && cp <= 2617 || cp >= 2649 && cp <= 2654 || "\u0A05\u0A72\u0A73".includes(c);
}
function isWordBreak(u) {
  const c = u[0];
  return !(c >= "\u0A00" && c <= "\u0A7F") || c >= "\u0A66" && c <= "\u0A6F" || "\u0964\u0965\u0A74".includes(c);
}
function startsWithAt(text, combo, i) {
  if (i + combo.length > text.length) return false;
  for (let k = 0; k < combo.length; k++) if (text[i + k] !== combo[k]) return false;
  return true;
}
function getLayout(encoding) {
  const layout = LAYOUTS[encoding.toLowerCase()];
  if (!layout) throw new Error(`Unsupported encoding: ${encoding}; choose from ${ENCODINGS.join(", ")}`);
  return layout;
}
function convert(input, encoding = "anmollipi") {
  const layout = getLayout(encoding);
  let source = input;
  if (layout.macRomanRepair && [...source].some((c) => MAC_ONLY.has(c))) {
    source = source.split("\n").map((line) => [...line].some((c) => MAC_ONLY.has(c)) ? macRomanToWindows(line) : line).join("\n");
  }
  const text = [...source];
  const combos = layout.combos.map(([k, v]) => [[...k], v]);
  function match(i2) {
    for (const [combo, replacement] of combos) {
      if (startsWithAt(text, combo, i2)) return [replacement, combo.length];
    }
    const k = layout.keys[text[i2]];
    return k !== void 0 ? [k, 1] : [null, 1];
  }
  const SIHARI2 = "\u0A3F";
  const chars = [];
  const warnings = [];
  let pendingSihari = null;
  let lastClusterEnd = null;
  let consEnd = null;
  function flushOrphan() {
    if (pendingSihari === null) return;
    const at = lastClusterEnd != null ? lastClusterEnd : chars.length;
    chars.splice(at, 0, SIHARI2);
    warnings.push({ position: pendingSihari, char: text[pendingSihari], kind: "orphan_sihari", message: "sihari with no following consonant in its word" });
    pendingSihari = null;
  }
  let i = 0;
  while (i < text.length) {
    let [u, length] = match(i);
    if (u === null) {
      if (layout.passthrough.has(text[i])) {
        u = text[i];
      } else {
        flushOrphan();
        lastClusterEnd = consEnd = null;
        chars.push(text[i]);
        warnings.push({ position: i, char: text[i], kind: "unmapped", message: "no mapping; passed through" });
        i += 1;
        continue;
      }
    }
    if (!u) {
      i += length;
      continue;
    }
    if (length === 1 && layout.sihari.has(text[i])) {
      if (pendingSihari !== null) flushOrphan();
      pendingSihari = i;
      i += 1;
      continue;
    }
    const cps = [...u];
    if (isClusterBase(u)) {
      let k = 1;
      while (k < cps.length && (JOINS.has(cps[k]) || isClusterBase(cps[k]))) k++;
      chars.push(cps.slice(0, k).join(""));
      i += length;
      while (i < text.length) {
        const [next, n] = match(i);
        if (!next || !JOINS.has([...next][0])) break;
        chars.push(next);
        i += n;
        if (next === "\u0A4D" && i < text.length) {
          const [after, m] = match(i);
          if (after && isClusterBase(after)) {
            chars.push(after);
            i += m;
          }
        }
      }
      consEnd = chars.length;
      if (pendingSihari !== null) {
        chars.push(SIHARI2);
        pendingSihari = null;
      }
      if (cps.length > k) chars.push(cps.slice(k).join(""));
      lastClusterEnd = chars.length;
      continue;
    }
    if (JOINS.has(cps[0]) && consEnd !== null) {
      chars.splice(consEnd, 0, u);
      consEnd += 1;
      lastClusterEnd = chars.length;
      i += length;
      continue;
    }
    if (isWordBreak(u)) {
      flushOrphan();
      lastClusterEnd = consEnd = null;
    }
    chars.push(u);
    i += length;
  }
  flushOrphan();
  let out = chars.join("");
  for (const [parts, sign] of OVERLAID) out = out.split(parts).join(sign);
  out = out.replace(SIGN_FIRST, "$2$1");
  for (const [parts, vowel] of COMPOSE) out = out.split(parts).join(vowel);
  if (layout.oneNasalKey) out = out.replace(BINDI_AFTER, "\u0A02");
  if (layout.joinDandas) out = out.split("\u0964\u0964").join("\u0965");
  return { text: out.normalize("NFC"), warnings, encoding: layout.name };
}
function toUnicode(text, encoding = "anmollipi") {
  return convert(text, encoding).text;
}
function encodingForFont(fontName) {
  const name = fontName.replace(/^[A-Z]{6}\+/, "").toLowerCase().replace(/[\s_-]/g, "");
  for (const layout of Object.values(LAYOUTS)) {
    if (layout.fonts.some((f) => name.startsWith(f))) return layout.name;
  }
  return null;
}

// src/from-unicode.ts
var BASE = {
  "\u0A73": "a",
  "\u0A05": "A",
  "\u0A72": "e",
  "\u0A38": "s",
  "\u0A39": "h",
  "\u0A15": "k",
  "\u0A16": "K",
  "\u0A17": "g",
  "\u0A18": "G",
  "\u0A19": "|",
  "\u0A1A": "c",
  "\u0A1B": "C",
  "\u0A1C": "j",
  "\u0A1D": "J",
  "\u0A1E": "\\",
  "\u0A1F": "t",
  "\u0A20": "T",
  "\u0A21": "f",
  "\u0A22": "F",
  "\u0A23": "x",
  "\u0A24": "q",
  "\u0A25": "Q",
  "\u0A26": "d",
  "\u0A27": "D",
  "\u0A28": "n",
  "\u0A2A": "p",
  "\u0A2B": "P",
  "\u0A2C": "b",
  "\u0A2D": "B",
  "\u0A2E": "m",
  "\u0A2F": "X",
  "\u0A30": "r",
  "\u0A32": "l",
  "\u0A35": "v",
  "\u0A5C": "V"
};
var NUKTA_FORMS = {
  "\u0A38\u0A3C": "S",
  "\u0A16\u0A3C": "^",
  "\u0A17\u0A3C": "Z",
  "\u0A1C\u0A3C": "z",
  "\u0A2B\u0A3C": "&",
  "\u0A32\u0A3C": "L"
};
var JOINED = {
  "\u0A4D\u0A39": "H",
  "\u0A4D\u0A30": "R",
  "\u0A4D\u0A35": "\xCD",
  "\u0A4D\u0A2F": "\xCE",
  "\u0A4D\u0A1F": "\u2020",
  "\u0A4D\u0A28": "\u02DC",
  "\u0A4D\u0A24": "\u0153",
  "\u0A4D\u0A1A": "\xE7",
  "\u0A75": "\xB4",
  "\u0A51": "@"
};
var SIGNS = {
  "\u0A3E": "w",
  "\u0A40": "I",
  "\u0A41": "u",
  "\u0A42": "U",
  "\u0A47": "y",
  "\u0A48": "Y",
  "\u0A4B": "o",
  "\u0A4C": "O",
  "\u0A70": "M",
  "\u0A02": "N",
  "\u0A71": "`",
  "\u0A03": "\xDA",
  "\u0A01": "`N"
};
var SIHARI = "\u0A3F";
var INDEPENDENT = {
  "\u0A06": "Aw",
  "\u0A10": "AY",
  "\u0A14": "AO",
  "\u0A07": "ie",
  "\u0A08": "eI",
  "\u0A0F": "ey",
  "\u0A09": "au",
  "\u0A0A": "aU",
  "\u0A13": "E"
};
var OTHER = {
  "\u0A66": "0",
  "\u0A67": "1",
  "\u0A68": "2",
  "\u0A69": "3",
  "\u0A6A": "4",
  "\u0A6B": "5",
  "\u0A6C": "6",
  "\u0A6D": "7",
  "\u0A6E": "8",
  "\u0A6F": "9",
  "\u0964": "[",
  "\u0965": "]",
  "\u0A74": "<>"
};
function fromUnicode(text) {
  var _a, _b, _c, _d, _e;
  const cps = [...text.normalize("NFC")];
  let out = "";
  let i = 0;
  while (i < cps.length) {
    const c = cps[i];
    if (BASE[c]) {
      let cluster;
      if (cps[i + 1] === "\u0A3C") {
        cluster = (_a = NUKTA_FORMS[c + "\u0A3C"]) != null ? _a : BASE[c] + "\xE6";
        i += 2;
      } else {
        cluster = BASE[c];
        i += 1;
      }
      for (; ; ) {
        const pair = cps[i] === "\u0A4D" ? cps[i] + ((_b = cps[i + 1]) != null ? _b : "") : null;
        if (pair && JOINED[pair]) {
          cluster += JOINED[pair];
          i += 2;
        } else if (JOINED[cps[i]]) {
          cluster += JOINED[cps[i]];
          i += 1;
        } else {
          break;
        }
      }
      let sihari = "";
      let signs = "";
      while (i < cps.length && (cps[i] === SIHARI || SIGNS[cps[i]])) {
        if (cps[i] === SIHARI) sihari = "i";
        else signs += SIGNS[cps[i]];
        i += 1;
      }
      out += sihari + cluster + signs;
      continue;
    }
    out += (_e = (_d = (_c = INDEPENDENT[c]) != null ? _c : SIGNS[c]) != null ? _d : OTHER[c]) != null ? _e : c;
    i += 1;
  }
  return out;
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ENCODINGS,
  LAYOUTS,
  convert,
  encodingForFont,
  fromUnicode,
  getLayout,
  toUnicode
});

window.BoloLegacy = module.exports;
})();
