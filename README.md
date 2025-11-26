# 🦃 Friendsgiving Potluck

A beautiful, server-hosted potluck coordinator with recipe sharing.

![Thanksgiving themed](https://img.shields.io/badge/theme-Thanksgiving-orange)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)

## Features

- **Add dishes**: Submit what you're bringing with category tagging
- **One submission per person**: Prevents duplicate entries by name
- **Optional recipes**: Share your recipe with the group
- **Live updates**: Auto-refreshes every 30 seconds
- **Category filtering**: Browse by appetizers, mains, sides, desserts, or beverages
- **Persistent storage**: All data saved to JSON file on server

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm start
```

Then open http://localhost:3000 in your browser.

## Deployment Options

### Option 1: Run on Your Computer (Local Network)
1. Find your local IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Run `npm start`
3. Share `http://YOUR-IP:3000` with friends on the same WiFi

### Option 2: Deploy to a VPS (DigitalOcean, Linode, etc.)
```bash
# On your server
git clone <your-repo> friendsgiving
cd friendsgiving
npm install
npm start

# For production, use PM2:
npm install -g pm2
pm2 start server.js --name friendsgiving
```

### Option 3: Deploy to Railway/Render/Fly.io
These platforms auto-detect Node.js apps. Just push your code and they'll handle the rest.

### Option 4: Deploy to Heroku
```bash
heroku create your-friendsgiving
git push heroku main
```

## Data Storage

All submissions are stored in `potluck-data.json` in the project root. To reset:
```bash
rm potluck-data.json
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dishes` | Get all submitted dishes |
| POST | `/api/dishes` | Add a new dish |
| DELETE | `/api/dishes/:id` | Remove a dish (admin) |

### POST /api/dishes Body
```json
{
  "name": "Sarah",
  "dish": "Pumpkin Pie",
  "category": "dessert",
  "recipe": "Optional recipe text..."
}
```

## Categories
- `appetizer` - Starters and snacks
- `main` - Main courses (turkey, ham, etc.)
- `side` - Side dishes (stuffing, potatoes, etc.)
- `dessert` - Sweets and desserts
- `beverage` - Drinks

## Customization

Edit `public/index.html` to:
- Change the title/subtitle
- Modify the color scheme (CSS variables at top)
- Add/remove categories
- Customize the footer message

## License

Made with ❤️ for friends who feast together
