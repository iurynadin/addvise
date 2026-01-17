
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./*.html",
        "./src/**/*.{js,html}",
    ],
    theme: {
        container: {
            padding: {
                DEFAULT: '1rem',
            },
            center: true,
        },
        extend: {
            colors: {
                gray_default: "#58595b",
                green_default: "#7ed94c"
            },
            fontFamily: {
                'sora': ['Sora', 'sans-serif'],
                'hostgrotesk': ['Host Grotesk', 'sans-serif'],
            },
            padding: {
                eventcard_mobile: 'calc(calc(212 / 280) * 100%)',
            },
        },
        screens: {
            'xs': '480px',
            'sm': '600px',
            'md': '782px',
            'lg': '1024px',
            'xl': '1280px',
            '2xl': '1440px',
            '3xl': '1920px'
        }
    },
    plugins: [],
};
