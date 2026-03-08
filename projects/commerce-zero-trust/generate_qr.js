const QRCode = require('qrcode');
const fs = require('fs');

const url = 'exp://172.30.1.86:8081';
const outputPath = '/Users/jeremy/.gemini/antigravity/brain/c8cc7ee0-8964-4e8e-9c2e-833faa04cca4/commerce_zero_trust_qr.png';

QRCode.toFile(outputPath, url, {
    color: {
        dark: '#000000',  // Black dots
        light: '#FFFFFF' // White background
    },
    width: 500
}, function (err) {
    if (err) throw err;
    console.log('QR Code generated successfully at ' + outputPath);
});
