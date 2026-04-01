const esbuild = require("esbuild");
const path = require("path");
const fs = require("fs");

// Paths
const outdir = "dist";
const outfile = path.join(outdir, "bundle.js");

// Ensure dist exists
if (!fs.existsSync(outdir)) {
    fs.mkdirSync(outdir);
}

esbuild.build({
    entryPoints: ["src/index.ts"], // change if your entry is different
    bundle: true,

    // 🔑 Critical for file:// compatibility
    format: "iife",              // no ES modules in output
    platform: "browser",
    target: ["es2017"],

    // 🔥 Disable all code splitting
    splitting: false,

    // Output
    outfile: outfile,

    // Optional but useful
    sourcemap: true,
    minify: false,

    // Handle assets if needed
    loader: {
        ".png": "file",
        ".svg": "file",
        ".css": "css"
    },

    logLevel: "info"
}).catch(() => process.exit(1));