# Foodies Valentine's Specialty Cocktails Menu

A mobile-optimized seasonal drink menu for Foodies (Richland + Kennewick, WA) matching the February 2024 PDF design.

## Features

- ✅ Exact copy from PDF (same wording, hierarchy, drink names)
- ✅ Mobile-first responsive design
- ✅ Location selector (Kennewick / Richland)
- ✅ Interactive drink modals with images
- ✅ Print-friendly CSS
- ✅ Full keyboard navigation and accessibility
- ✅ Valentine theme with soft blush colors and elegant typography

## Setup Instructions

### 1. Add Images

Place the following images in the `images/` folder:

- `cherry-on-top.jpg` - Image for CHERRY ON TOP cocktail
- `smokey-eyes.jpg` - Image for SMOKEY EYES cocktail
- `anggys-strawberry-milkshake.jpg` - Image for ANGGY'S STRAWBERRY MILKSHAKE
- `mocktail-beating-heart.jpg` - Image for MOCKTAIL — BEATING HEART
- `placeholder.jpg` (optional) - Fallback image if any drink image is missing

**Image Recommendations:**
- Format: JPG or WebP
- Size: 800-1200px width recommended for mobile optimization
- Aspect ratio: 4:3 or 16:9 works well

If an image is missing, the modal will attempt to load `placeholder.jpg`. If that's also missing, a drink emoji placeholder will appear.

### 2. Run Locally

Simply open `index.html` in a web browser, or use a local server:

**Option 1: Direct file**
```
Open index.html in your browser
```

**Option 2: Python HTTP Server**
```bash
python -m http.server 8000
# Then visit http://localhost:8000
```

**Option 3: Node.js http-server**
```bash
npx http-server
# Then visit http://localhost:8080
```

### 3. Deploy to GitHub Pages

1. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Add Valentine's menu"
   git push origin main
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Source", select **main** branch and **/ (root)** folder
   - Click **Save**

3. **Access your site:**
   - Your menu will be available at: `https://[username].github.io/[repository-name]/`

## File Structure

```
.
├── index.html          # Main HTML structure
├── styles.css          # All styling (mobile-first, print styles)
├── app.js              # JavaScript for interactivity
├── images/             # Drink images folder
│   ├── cherry-on-top.jpg
│   ├── smokey-eyes.jpg
│   ├── anggys-strawberry-milkshake.jpg
│   ├── mocktail-beating-heart.jpg
│   └── placeholder.jpg (optional)
└── README.md           # This file
```

## Menu Items (Exact Copy from PDF)

1. **CHERRY ON TOP**
   - Vanilla Bourbon, Cherry Simple, Fresh Sour,
   - Egg White Foam

2. **SMOKEY EYES**
   - Blanco Tequila, Mezcal, Fresh Grapefruit Juice,
   - Rosemary Simple, Fresh Lime

3. **ANGGY'S STRAWBERRY MILKSHAKE**
   - Strawberry Purée, Strawberry Baileys,
   - Vodka, Orgeat, Cream Drizzle

4. **MOCKTAIL — BEATING HEART**
   - Pomegranate Juice, Fresh Lemon, Rosemary Simple,
   - NA Sparkling Wine

## Customization

### Change Menu Items

Edit the `MENUS` object in `app.js`:

```javascript
const MENUS = {
    kennewick: [ /* your drinks */ ],
    richland: [ /* your drinks */ ]
};
```

### Update Colors

Edit CSS variables in `styles.css`:

```css
:root {
    --blush-pink: #f5e6e8;
    --soft-rose: #e8c4c8;
    --deep-rose: #d4a5a9;
    /* ... */
}
```

### Change Fonts

Update the Google Fonts link in `index.html` and corresponding font-family declarations in `styles.css`.

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Print functionality tested in Chrome and Safari

## Accessibility Features

- ✅ Keyboard navigation (Tab, Enter, Space, Arrow keys)
- ✅ Focus management and focus trap in modals
- ✅ ARIA labels and roles
- ✅ Screen reader friendly
- ✅ High contrast text
- ✅ Focus visible indicators

## Print Functionality

Click the "Print Menu" button or use `Ctrl+P` / `Cmd+P`. The print stylesheet automatically:
- Hides location selector and print button
- Removes decorative elements
- Optimizes layout for paper
- Maintains drink formatting

## Notes

- The menu uses exact wording from the PDF
- Both locations (Kennewick/Richland) currently show the same menu items
- Code is structured to allow location-specific menus in the future
- All decorative elements are CSS-generated (no copied artwork)
