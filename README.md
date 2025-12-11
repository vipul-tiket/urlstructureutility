# urlstructureutility


clone 
npm run dev


change URL array in checkUrlStatus.js file to run your test cases.

## BTS Stadium Map Visualization

Interactive stadium map visualizations for BTS events in Indonesia, available in both 3D and 2D views.

### Features
- **5000+ Seats**: Realistic stadium layout with over 5200 seats
- **3D Visualization** (`bts.html`): Interactive 3D view using Three.js
- **2D Visualization** (`bts-2d.html`): Top-down 2D view using D3.js with screen on one side
- **Real-time Statistics**: Shows filled/empty seats and occupancy rate
- **Mouse Controls (3D)**: 
  - Left Click + Drag: Rotate view
  - Right Click + Drag: Pan
  - Scroll: Zoom in/out
- **Mouse Controls (2D)**:
  - Scroll: Zoom in/out
  - Click + Drag: Pan
- **Stadium Features**: Sections, rows, stairs, aisles, proper spacing, and main screen
- **Seat Data**: Array of objects with seat information (id, section, row, seatNumber, position, status)

### How to Run

Simply open `bts.html` (3D view) or `bts-2d.html` (2D view) in a web browser. No build process required - all dependencies are loaded via CDN.

```bash
# Option 1: Open directly in browser
open bts.html      # 3D view
open bts-2d.html    # 2D view

# Option 2: Use a local server (recommended)
python3 -m http.server 8000
# Then navigate to:
# - http://localhost:8000/bts.html (3D view)
# - http://localhost:8000/bts-2d.html (2D view)

# Option 3: Use Node.js http-server
npx http-server -p 8000
```

You can switch between 3D and 2D views using the toggle buttons in each view.

### Seat Data Structure

Each seat is represented as an object:
```javascript
{
    id: 1,
    section: 1,
    row: 1,
    seatNumber: 1,
    x: 25.5,
    y: 0,
    z: 0,
    angle: 0,
    isFilled: true,
    status: 'filled' // or 'empty'
}
```

The seat data is generated programmatically and can be accessed via the `getSeatData()` function in the browser console.
