# 🚀 Netlify Deployment Guide

## Quick Deploy

### Option 1: Deploy via Netlify UI (Recommended)

1. **Push your code to GitHub/GitLab/Bitbucket**
2. **Go to [netlify.com](https://netlify.com)**
3. **Click "New site from Git"**
4. **Choose your repository**
5. **Configure build settings:**
   - **Build command:** `npm run build`
   - **Publish directory:** `build`
   - **Node version:** `18`
6. **Click "Deploy site"**

### Option 2: Deploy via Netlify CLI

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy --prod --dir=build
   ```

## Build Configuration

The project is already configured for Netlify with:

- ✅ `netlify.toml` - Build settings and redirects
- ✅ `public/_redirects` - Client-side routing support
- ✅ `.nvmrc` - Node.js version specification
- ✅ `package.json` - Proper build scripts

## Build Commands

- **Development:** `npm start`
- **Production Build:** `npm run build`
- **Netlify Optimized Build:** `npm run build:netlify`

## Environment Variables (Optional)

You can set these in Netlify's environment variables section:

- `NODE_VERSION` = `18`
- `GENERATE_SOURCEMAP` = `false` (for smaller builds)

## Post-Deployment

After deployment:

1. **Check your site** at the provided Netlify URL
2. **Set up custom domain** (optional)
3. **Enable HTTPS** (automatic with Netlify)
4. **Set up form handling** (if needed)

## Troubleshooting

### Build Fails
- Ensure Node.js version 18+ is used
- Check that all dependencies are installed
- Verify the build command is correct

### 404 Errors on Refresh
- The `_redirects` file should handle this
- Ensure `netlify.toml` has proper redirects

### 3D Elements Not Working
- Check browser console for errors
- Ensure WebGL is enabled in the browser
- Verify Three.js dependencies are compatible

## Support

If you encounter issues:
1. Check the build logs in Netlify
2. Verify all configuration files are present
3. Test the build locally with `npm run build`
