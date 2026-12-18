module.exports = function(api) {
    api.cache(true);

    return {
        presets: [["babel-preset-expo", {
            jsxImportSource: "nativewind"
        }], "nativewind/babel"],

        plugins: [["module-resolver", {
            root: ["./"],

            alias: {
                "@": "./",
                "tailwind.config": "./tailwind.config.js"
            }
        }]],

        env: {
            // Bỏ console.log khi build production, giữ lại error và warn.
            production: {
                plugins: [["transform-remove-console", { exclude: ["error", "warn"] }]]
            }
        }
    };
};