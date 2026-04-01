module.exports = {
  plugins: [
    require('posthtml-inline-assets')({
      cwd: './dist',
      errors: 'warn'
    })
  ]
};