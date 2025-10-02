# Spice Haven E-commerce Website

A beautiful e-commerce website for selling artisan spices, pickles, and condiments.

## How to Add Your Own Images

After downloading this project, you need to add your product images to make them visible.

### Required Images

Add these files to the `/public` folder:

#### Product Images (Required)
1. `traditional-beef-achar-pickle-in-glass-jar.jpg` - Product 1 image
2. `red-chilli-oil-in-elegant-glass-bottle.jpg` - Product 2 image
3. `artisan-chilli-sauce-in-premium-bottle.jpg` - Product 3 image
4. `garlic-pickle-achar-in-glass-jar.jpg` - Product 4 image
5. `chilli-crisp-with-fried-garlic-in-jar.jpg` - Product 5 image
6. `mango-pickle-achar-in-traditional-jar.jpg` - Product 6 image

#### Video Files (Optional)
1. `hero-video.mp4` - Hero section background video
2. `spices-pattern.jpg` - Video poster/thumbnail image

### How to Change Images

**Option 1: Use the same filenames**
- Simply replace the files in `/public` folder with your own images
- Keep the same filenames as listed above
- No code changes needed!

**Option 2: Use different filenames**
- Add your images to `/public` folder with any filename
- Open `script.js`
- Find the products array and update the `image` property with your new filename
- Example: Change `image: "public/my-product.jpg"` to match your file

### Recommended Image Sizes

- **Product Images**: 800x800px (square format works best)
- **Video Poster**: 1920x1080px (landscape format)
- **Video**: 1920x1080px, MP4 format

## Running the Website

**Simply double-click `index.html` to open it in your browser!**

The website will work immediately when you open the HTML file. No server needed!

(Optional: You can also use a local server like Live Server in VS Code for development)

## Project Structure

\`\`\`
/
├── index.html          # Main homepage
├── checkout.html       # Checkout page
├── styles.css          # All styles
├── script.js           # Main JavaScript (products, cart)
├── checkout.js         # Checkout page JavaScript
├── public/             # Add your images here!
│   ├── product-1.jpg
│   ├── product-2.jpg
│   └── ...
└── README.md          # This file
\`\`\`

## Customization

### Change Product Details
Edit the `products` array in `script.js`:
- `name`: Product name
- `description`: Product description
- `price`: Product price
- `image`: Image filename (must be in public/ folder)

### Change Colors
Edit `styles.css` and look for the CSS variables at the top:
- `--primary`: Main brand color
- `--secondary`: Secondary color
- `--accent`: Accent color

### Change Text Content
Edit `index.html` to change:
- Hero section text
- About section
- Contact information
- Footer text

## Support

For issues or questions, please refer to the code comments in each file.
