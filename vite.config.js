/** @type {import('vite').UserConfig} */
export default {
    // Set base to './' so assets are loaded relatively.
    // This allows deployment to https://user.github.io/repo/ without needing to know 'repo' upfront.
    base: './',
    build: {
        outDir: 'dist',
        assetsDir: 'assets',
        sourcemap: true
    }
}
