// Tạo lucide-icons.js chỉ chứa các icon app dùng (thay bản lucide đầy đủ 356 KB từ unpkg).
// Chạy ở thư mục gốc repo:  npm i --no-save lucide@0.460.0 esbuild && node build/lucide/build-icons.js
// Thêm icon mới (data-lucide="..." hoặc tên icon trong chuỗi JS) → chạy lại lệnh này.
const fs = require("fs"), path = require("path"), { execSync } = require("child_process");
const root = path.resolve(__dirname, "../.."), L = require(require.resolve("lucide", { paths: [root] }));
const pascal = s => s.replace(/(\w)(\w*)(_|-|\s*)/g, (m, a, b) => a.toUpperCase() + b.toLowerCase()); // giống lucide.createIcons
const names = new Set(Object.keys(L).filter(k => /^[A-Z]/.test(k) && L[k] && Array.isArray(L[k])));
const found = new Set();
for (const f of fs.readdirSync(root).filter(f => /\.(js|html)$/.test(f) && f !== "lucide-icons.js")){
  const t = fs.readFileSync(path.join(root, f), "utf8");
  for (const m of t.matchAll(/["'`]([a-z][a-z0-9-]{0,40})["'`$]/g)){ const p = pascal(m[1]); if (names.has(p)) found.add(p); }
}
const ps = [...found].sort(), entry = path.join(__dirname, ".entry.js");
fs.writeFileSync(entry, `import {createIcons, ${ps.join(",")}} from "lucide";\nconst icons = {${ps.join(",")}};\nwindow.lucide = {icons, createIcons: o => createIcons(Object.assign({icons}, o || {}))};\n`);
execSync(`npx esbuild "${entry}" --bundle --minify --format=iife --legal-comments=none --outfile="${path.join(root, "lucide-icons.js")}"`, { cwd: root, stdio: "inherit" });
fs.unlinkSync(entry);
const out = path.join(root, "lucide-icons.js");
fs.writeFileSync(out, `/* Lucide 0.460.0 (ISC License) – bản rút gọn ${ps.length} icon, tạo bởi build/lucide/build-icons.js */\n` + fs.readFileSync(out, "utf8"));
console.log(ps.length, "icons");
