# Bill Generator Website

A lightweight, client-side bill generator for small shops and firms. All data is stored locally in the browser using localStorage - no backend or database required!

## Features

✅ **Shop Setup** - One-time configuration of shop details  
✅ **Inventory Management** - Add, edit, and delete items with prices  
✅ **Bill Generation** - Select items, set quantities, and create bills  
✅ **Customer Details** - Capture customer name and phone number  
✅ **Bill History** - View and search all generated bills  
✅ **Print Bills** - Print-friendly receipt format  
✅ **Data Backup** - Export and import your data as JSON  
✅ **Responsive Design** - Works on mobile, tablet, and desktop  
✅ **No Server Required** - Pure client-side application

## Quick Start

### Local Testing

1. Open `index.html` in any modern web browser
2. Set up your shop details (one-time)
3. Start adding items and creating bills!

### Deploy to Vercel

1. Install Vercel CLI (if not already installed):
   ```bash
   npm install -g vercel
   ```

2. Navigate to the project directory:
   ```bash
   cd c:\Users\kuram\Desktop\Bill
   ```

3. Deploy to Vercel:
   ```bash
   vercel
   ```

4. Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? (Select your account)
   - Link to existing project? **N**
   - Project name? **bill-generator** (or your choice)
   - In which directory is your code located? **./**
   - Want to override settings? **N**

5. Your site will be live at the URL provided by Vercel!

### Alternative: Deploy via Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Sign in and click "Add New Project"
3. Import your GitHub repository (or upload files)
4. Click "Deploy"

That's it! No build configuration needed.

## How to Use

### First Time Setup
1. When you first open the website, you'll see a setup modal
2. Enter your shop/firm name (required)
3. Optionally add owner name and contact number
4. Click "Start Using Bill Generator"

### Managing Inventory
1. Click on "📦 Inventory" tab
2. Click "+ Add New Item" button
3. Enter item name, price, and optional description
4. Click "Save Item"
5. Edit or delete items using the buttons on each item card

### Creating Bills
1. Click on "🧾 Create Bill" tab
2. Click on items from the left panel to add them to the bill
3. Use +/- buttons to adjust quantities
4. Click "Proceed to Customer Details"
5. Enter customer name and phone number
6. Click "Generate Bill" to create and view the receipt
7. Print the bill using the "Print Bill" button

### Viewing Bill History
1. Click on "📋 Bill History" tab
2. Search bills by customer name or phone number
3. Click on any bill to view the full receipt

### Data Backup
1. Go to Bill History section
2. Click "💾 Export Data" to download a JSON backup
3. Click "📂 Import Data" to restore from a backup file

## Important Notes

⚠️ **Data Storage**: All data is stored in your browser's localStorage. This means:
- Data persists only on the specific browser/device you're using
- Clearing browser data will delete all your bills and items
- Switching browsers or devices requires data export/import
- For small-scale use, this is perfect and requires no setup!

💡 **Recommendation**: Regularly export your data as backup

## Technical Details

- **Pure Client-Side**: HTML, CSS, and JavaScript only
- **No Dependencies**: No frameworks or libraries needed
- **localStorage API**: For data persistence
- **Responsive Design**: Mobile-first CSS approach
- **Print Support**: Special CSS for printing receipts

## File Structure

```
Bill/
├── index.html     # Main HTML structure
├── styles.css     # All styling and responsive design
├── app.js         # Core JavaScript functionality
└── README.md      # This file
```

## Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (v90+)
- ✅ Firefox (v88+)
- ✅ Safari (v14+)
- ✅ Mobile browsers

## Support

For issues or questions, this is a standalone project with no external support. The code is simple and well-commented for easy customization.

## License

Free to use and modify for your business needs.

---

**Made with ❤️ for small businesses**
