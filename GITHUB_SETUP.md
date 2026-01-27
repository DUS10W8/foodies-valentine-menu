# GitHub Setup Instructions

## Step 1: Create a New Repository on GitHub

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **+** icon in the top right corner
3. Select **"New repository"**
4. Fill in the details:
   - **Repository name**: `foodies-valentines-menu` (or your preferred name)
   - **Description**: "Valentine's Specialty Cocktails Menu for Foodies"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click **"Create repository"**

## Step 2: Connect Your Local Repository

After creating the repository, GitHub will show you commands. Use these commands (replace `YOUR_USERNAME` with your GitHub username):

```bash
cd "c:\Users\tsaboya\Desktop\fresh sheet website"
git remote add origin https://github.com/YOUR_USERNAME/foodies-valentines-menu.git
git branch -M main
git push -u origin main
```

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top menu)
3. Scroll down to **Pages** in the left sidebar
4. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Click **Save**

## Step 4: Access Your Live Site

Your menu will be available at:
```
https://YOUR_USERNAME.github.io/foodies-valentines-menu/
```

(Note: It may take a few minutes for the site to go live after enabling Pages)

## Quick Commands Reference

If you already have the repository URL, just run:

```bash
cd "c:\Users\tsaboya\Desktop\fresh sheet website"
git remote add origin YOUR_REPOSITORY_URL
git branch -M main
git push -u origin main
```
