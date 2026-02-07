import React, { useEffect } from 'react';

const ThemeManager = ({ imageUrl }) => {
    useEffect(() => {
        if (!imageUrl) return;

        const extractColors = (url) => {
            const img = new Image();
            img.crossOrigin = "Anonymous";
            img.src = url;

            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);

                const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
                const colorCounts = {};
                let maxCount = 0;
                let dominantColor = '#10b981';

                // Sample pixels (every 50th to save performance)
                for (let i = 0; i < imageData.length; i += 200) {
                    const r = imageData[i];
                    const g = imageData[i + 1];
                    const b = imageData[i + 2];

                    // Skip neutral (too dark/too light/grey)
                    const brightness = (r + g + b) / 3;
                    if (brightness < 40 || brightness > 220) continue;

                    const rgb = `${r},${g},${b}`;
                    colorCounts[rgb] = (colorCounts[rgb] || 0) + 1;

                    if (colorCounts[rgb] > maxCount) {
                        maxCount = colorCounts[rgb];
                        dominantColor = `rgb(${rgb})`;
                    }
                }

                const root = document.documentElement;
                root.style.setProperty('--accent-color', dominantColor);

                // Generate a secondary darker or lighter version
                const [r, g, b] = dominantColor.match(/\d+/g).map(Number);
                const secondaryColor = `rgba(${r}, ${g}, ${b}, 0.6)`;
                root.style.setProperty('--accent-secondary', secondaryColor);
            };
        };

        extractColors(imageUrl);
    }, [imageUrl]);

    return null;
};

export default ThemeManager;
