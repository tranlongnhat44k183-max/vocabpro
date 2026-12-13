// Build CSS: npx tailwindcss@3.4.17 -c build/tailwind.config.js -i build/input.css -o app.css --minify  (chạy ở thư mục gốc repo)
module.exports = {
  content: ["./index.html", "./*.js"],
  darkMode: 'class',
  theme: { extend: {
    fontFamily: { sans: ['Inter','ui-sans-serif','system-ui','-apple-system','Segoe UI','Roboto','sans-serif'] },
    boxShadow: { soft: '0 10px 30px -10px rgba(15,23,42,0.08)', glow: '0 14px 36px -10px rgba(79,70,229,0.35)' }
  } }
};
