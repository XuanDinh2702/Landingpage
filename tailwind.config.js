/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./app/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#b29e63",
                pageBg: "#f8f6f2",
                navy: "#001F3F",
                darknavy: "#000F2E",
            },
        },
    },
    plugins: [],
}
