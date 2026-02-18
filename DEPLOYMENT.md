# Quick Deployment Guide for HariMitra

## 🚀 Choose Your Deployment Method

### Option 1: GitHub Pages (FREE & Easy)
**Best for**: Simple hosting, students, portfolios

#### Steps:
1. Create a GitHub account at https://github.com
2. Create a new repository named `harimitra`
3. Upload all files to the repository
4. Go to Settings → Pages
5. Select Source: "Deploy from main branch"
6. Click Save
7. Your site will be live at: `https://your-username.github.io/harimitra/`

#### Update API URL:
```javascript
// In script.js, line 2-3
const API_URL = 'https://sudhir75-harimitra.hf.space/predict';
```

---

### Option 2: Netlify (FREE & Fast)
**Best for**: Production apps, custom domains, automatic deployments

#### Method A: Drag & Drop
1. Go to https://www.netlify.com/
2. Sign up for free
3. Click "Add new site" → "Deploy manually"
4. Drag your project folder
5. Done! You'll get a URL like: `https://harimitra.netlify.app`

#### Method B: Git Integration
1. Push code to GitHub
2. Go to Netlify
3. Click "Import from Git"
4. Select your repository
5. Deploy!

---

### Option 3: Vercel (FREE & Fast)
**Best for**: Developers, quick deployments

#### Steps:
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Navigate to project folder:
   ```bash
   cd harimitra
   ```

3. Deploy:
   ```bash
   vercel
   ```

4. Follow prompts and you're done!

---

## 🔧 Configuration Before Deployment

### Step 1: Update API URL

Open `script.js` and update line 2:

```javascript
const API_URL = 'YOUR_ACTUAL_API_URL';
```

**Replace with**:
- Hugging Face Space: `https://sudhir75-harimitra.hf.space/predict`
- Local API: `http://localhost:8000/predict`
- Custom API: Your API endpoint

### Step 2: Test Locally

Open `index.html` in your browser and test:
1. Upload an image
2. Click "Analyze Disease"
3. Check if results appear

If there are errors, check browser console (F12).

---

## 📝 Checklist Before Going Live

- [ ] API URL is correctly configured in `script.js`
- [ ] Tested image upload and analysis
- [ ] All images load correctly
- [ ] Mobile responsive (test on phone)
- [ ] No console errors (press F12)
- [ ] Contact information updated
- [ ] README updated with your info

---

## 🌐 Custom Domain (Optional)

### For GitHub Pages:
1. Buy domain from Namecheap, GoDaddy, etc.
2. Add CNAME file to repository with your domain
3. Update DNS settings in domain provider
4. Enable HTTPS in GitHub Pages settings

### For Netlify/Vercel:
1. Go to domain settings
2. Add custom domain
3. Update DNS records as instructed
4. SSL certificate is automatic!

---

## 🐛 Common Deployment Issues

### Issue 1: "Cannot connect to API"
**Solution**: Check if API URL is correct and accessible

### Issue 2: Images not loading
**Solution**: Ensure all file paths are relative (not absolute)

### Issue 3: CORS errors
**Solution**: Your API must have CORS enabled for your domain

### Issue 4: 404 Not Found
**Solution**: 
- For GitHub Pages: Ensure repository name matches URL
- For Netlify: Check redirects in `netlify.toml`

---

## 📊 After Deployment

### Monitor Your Site:
- Check analytics (if enabled)
- Monitor error reports
- Test on different devices
- Get user feedback

### Update Your Site:
1. Make changes locally
2. Test changes
3. Commit to Git:
   ```bash
   git add .
   git commit -m "Update: description"
   git push
   ```
4. Auto-deploys on Netlify/Vercel!

---

## 💡 Tips for Academic Projects

1. **Demo Video**: Record a screen recording showing the app in action
2. **Documentation**: Include this README in your project report
3. **Screenshots**: Take screenshots for your presentation
4. **Live Demo**: Always have a deployed version ready
5. **Backup**: Keep local copy and cloud backup

---

## 📞 Need Help?

### Deployment Issues:
- GitHub Pages: https://pages.github.com/
- Netlify: https://docs.netlify.com/
- Vercel: https://vercel.com/docs

### General Questions:
- Open an issue on GitHub
- Check README.md
- Review browser console for errors

---

## ✅ You're Done!

Your HariMitra web app is now live! 🎉

Share your URL with:
- Professors/Teachers
- Friends and family
- On social media
- In your resume/portfolio

---

**Last Updated**: February 2025
**Version**: 1.0.0
