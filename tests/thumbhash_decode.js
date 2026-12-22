// Runs the client's own ThumbHash decoder against a hash from
// photolib/pipeline/features.py. The stubs below are just enough canvas to capture the
// ImageData.
//
//   node tests/thumbhash_decode.js ui/src/lib/thumbhash.js <base64 hash>
//
// The source module, not the built bundle: the slice below finds the function
// by name, which minification removes. Slicing from `function` also drops the
// `export` keyword in front of it, which is what lets `new Function` evaluate
// an ES module's contents.
//
// prints {"w":…, "h":…, "data":[r,g,b,a, …]} on stdout.

const fs = require("fs");

const source = fs.readFileSync(process.argv[2], "utf8");
const start = source.indexOf("function thumbHashToDataURL");
if (start < 0) throw new Error("thumbHashToDataURL is not in " + process.argv[2]);

let captured = null;
global.atob = (b64) => Buffer.from(b64, "base64").toString("binary");
global.document = {
  createElement: () => ({
    width: 0,
    height: 0,
    getContext: () => ({
      createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
      putImageData: (image) => { captured = image; },
    }),
    toDataURL: () => "data:image/png;base64,stub",
  }),
};

const decode = new Function(source.slice(start) + "; return thumbHashToDataURL;")();
const url = decode(process.argv[3]);
if (!url) throw new Error("the shipped decoder returned null");
process.stdout.write(
  JSON.stringify({ w: captured.width, h: captured.height, data: Array.from(captured.data) })
);
