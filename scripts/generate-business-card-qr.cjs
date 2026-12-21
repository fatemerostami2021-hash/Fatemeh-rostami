const QRCode = require("qrcode");
const path = require("node:path");
QRCode.toFile(path.join(__dirname, "../public/business-card-qr.svg"), "https://fatemeh-rostami.vercel.app/business-card", { type: "svg", errorCorrectionLevel: "M", margin: 4, width: 512, color: { dark: "#111111", light: "#ffffff" } }).catch(error => { console.error(error); process.exitCode = 1; });
