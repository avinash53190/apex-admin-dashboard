# ⚡ ApexUI — Admin Dashboard

A premium SaaS admin dashboard built with React, Tailwind CSS, Recharts, and Framer Motion.

![ApexUI Dashboard Preview](https://placehold.co/1200x630/0a0f1e/06b6d4?text=ApexUI+Dashboard&font=montserrat)

## ✨ Features

- 🌙 **Dark/Light mode** toggle with smooth transitions
- 📊 **Interactive charts** — Line, Bar, and Pie (Recharts)
- 🎬 **Framer Motion animations** — page load, card hover, sidebar collapse
- 📱 **Fully responsive** — desktop, tablet, and mobile
- 🗂️ **Collapsible sidebar** with smooth animation
- 🔔 **Notification dropdown** with live badge
- 👤 **Profile dropdown** with user info
- 📋 **Data table** with status badges, pagination, and action menus
- 🔍 **Search input** with focus animations
- 💳 **Stat cards** with trend indicators

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or unzip the project
cd apex-admin-dashboard

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Sidebar.jsx       # Collapsible dark sidebar with nav items
│   ├── Topbar.jsx        # Search, notifications, profile dropdown
│   ├── StatCard.jsx      # Animated stats cards with trend indicators
│   ├── Charts.jsx        # Line, Bar, and Pie charts (Recharts)
│   └── DataTable.jsx     # Responsive table with status and actions
├── layout/
│   └── MainLayout.jsx    # Root layout with sidebar + topbar
├── pages/
│   └── Dashboard.jsx     # Main dashboard page
├── data/
│   └── mockData.js       # All mock data (stats, charts, users)
├── App.jsx               # Root with page routing state
├── main.jsx              # React entry point
└── index.css             # Tailwind + custom styles + fonts
```

## 🎨 Design System

| Token | Value |
|---|---|
| Primary | `#06b6d4` (Cyan 500) |
| Accent | `#8b5cf6` (Violet 500) |
| Success | `#10b981` (Emerald 500) |
| Warning | `#f59e0b` (Amber 500) |
| Background | `#0a0f1e` (Dark) / `#f8fafc` (Light) |
| Font (Display) | Syne |
| Font (Body) | DM Sans |

## 📦 Tech Stack

| Library | Version | Purpose |
|---|---|---|
| React | 18.x | UI framework |
| Vite | 5.x | Build tool |
| Tailwind CSS | 3.x | Utility-first styling |
| Framer Motion | 11.x | Animations |
| Recharts | 2.x | Data visualization |
| Lucide React | 0.263 | Icon library |

## 🛠️ Extending the Dashboard

### Adding a new page
1. Create `src/pages/YourPage.jsx`
2. Add to `src/data/mockData.js` navItems
3. Add to the switch in `src/App.jsx`
4. Add the icon mapping in `src/components/Sidebar.jsx`

### Adding a new stat card
Edit `src/data/mockData.js` — the `statsData` array. Each card takes:
```js
{
  id, title, value, growth, trend: "up" | "down",
  icon: "DollarSign" | "Users" | "ShoppingCart" | "TrendingUp",
  color: "cyan" | "violet" | "emerald" | "amber",
  bg: "from-X-500/20 to-X-500/5",
  border: "border-X-500/30"
}
```

## 📄 License

MIT — free to use for personal and commercial projects.

---

Built with ❤️ using React + Tailwind + Framer Motion
