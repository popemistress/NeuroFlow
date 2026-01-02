# Games System - Quick Setup Guide

## What's Been Added

### 1. Navigation Menu
- Added "Games" submenu under "Tools" section
- Menu link points to `/games`

### 2. Pages Created
- **`/games`** - Games lobby showing all available games
- **`/games/perilous-path`** - The Perilous Path game

### 3. Components
- **`Grid.tsx`** - Manages the game grid and tile layout
- **`Tile.tsx`** - Individual tile with animations and states

### 4. Game Logic
- **`gameLogic.ts`** - Core algorithms for:
  - Path generation
  - Validation
  - Scoring
  - Star ratings
  - Badge checking
  - Level progression

### 5. Database Models
- **`GameScore.ts`** - TypeScript interfaces for scores and leaderboard

### 6. API Routes
- **`/api/games/score`** - POST to save scores, GET to fetch user scores
- **`/api/games/leaderboard`** - GET leaderboard with filtering options

## Installation Complete ✅

All dependencies have been installed:
- ✅ `canvas-confetti` - For celebration animations
- ✅ `@types/canvas-confetti` - TypeScript types

## How to Run

1. **Start the development server** (if not already running):
   ```bash
   npm run dev
   ```

2. **Navigate to the game**:
   - Open your browser to `http://localhost:9002`
   - Click **Tools** in the left menu
   - Click **Games**
   - Click **Perilous Path** to play

## Features Available

### ✨ Gameplay
- Progressive difficulty (4x4 → 8x8 grids)
- Path preview (1.5 seconds)
- Real-time validation
- Timer countdown
- Immediate feedback

### 🏆 Scoring System
- Dynamic score calculation
- 1-3 star ratings
- Streak tracking
- 7 unlockable badges

### 🎵 Audio & Visual
- Sound effects (toggle on/off)
- Confetti celebrations
- Smooth Framer Motion animations
- Pulsing path preview

### 📊 Leaderboard
- Top 10 players
- Real-time rankings
- Best scores per user
- MongoDB-backed persistence

### 👤 User Features
- Requires login to save scores
- Anonymous play available (no score saving)
- Session tracking
- Personal best tracking

## Database Setup

The game uses your existing MongoDB connection. No additional setup needed!

### Collections Created Automatically
- `gameScores` - Stores all game scores
- Indexes are created on first use

## Testing the Game

### Quick Test Flow
1. Click "Start Game"
2. Watch the path highlight (1.5 seconds)
3. Click tiles in the same order
4. Complete the level to advance
5. Check the leaderboard on the right

### Test Different Scenarios
- ✅ Correct path → Confetti + Next level
- ❌ Wrong tile → "Try Again" message
- ⏱️ Timer runs out → Failure state
- 🔄 Restart level button works
- 🆕 New game button resets everything
- 🔇 Sound toggle works
- 📱 Responsive on mobile

## Customization

### Adjust Difficulty
Edit `src/lib/gameLogic.ts`:
```typescript
export function getNextLevelConfig(currentLevel: number) {
  // Modify these values:
  const gridSize = Math.min(4 + Math.floor(currentLevel / 3), 8);
  const pathLength = Math.min(3 + currentLevel, gridSize * gridSize - 1);
  const timeLimit = Math.max(15, 30 - currentLevel);
  
  return { gridSize, pathLength, timeLimit };
}
```

### Change Colors
Edit the game page (`src/app/(main)/games/perilous-path/page.tsx`):
- Main gradient: `from-slate-900 via-blue-900 to-slate-900`
- Accent color: `cyan-400`, `blue-600`
- Success: `green-400`
- Failure: `red-400`

### Modify Badges
Edit `src/lib/gameLogic.ts`:
```typescript
export function checkBadges(gameState: GameState): string[] {
  const badges: string[] = [];
  
  // Add your own badge conditions:
  if (gameState.level >= 5) badges.push('Pathfinder');
  // ... add more
  
  return badges;
}
```

## Adding More Games

### Step 1: Create Game Page
```bash
# Create new game directory
mkdir -p src/app/(main)/games/[your-game-name]
# Create page component
touch src/app/(main)/games/[your-game-name]/page.tsx
```

### Step 2: Add to Games Lobby
Edit `src/app/(main)/games/page.tsx`:
```typescript
const games = [
  {
    id: 'perilous-path',
    title: 'Perilous Path',
    // ... existing config
  },
  {
    id: 'your-game-name',
    title: 'Your Game Title',
    description: 'Game description...',
    icon: YourIcon, // from lucide-react
    color: 'from-purple-500 to-pink-600',
    difficulty: 'Easy',
    skills: ['Skill 1', 'Skill 2'],
  },
];
```

### Step 3: Create Game Logic
```bash
touch src/lib/yourGameLogic.ts
```

### Step 4: Use Existing APIs
The score and leaderboard APIs work for any game - just use a unique `gameId`.

## Troubleshooting

### Game doesn't start
- Check browser console for errors
- Ensure MongoDB is connected
- Verify all dependencies installed

### Scores not saving
- Make sure you're logged in
- Check `/api/games/score` endpoint
- Verify MongoDB connection in `.env.local`

### Leaderboard empty
- Play a game while logged in
- Click "Refresh" button
- Check MongoDB for `gameScores` collection

### Sound not working
- Check browser audio permissions
- Try clicking the sound toggle
- Some browsers block autoplay audio

### Animations laggy
- Close other browser tabs
- Check browser performance
- Reduce grid size for testing

## Next Steps

1. **Play the game** and test all features
2. **Check the leaderboard** after completing levels
3. **Try different difficulty levels** by progressing
4. **Test on mobile** for responsive design
5. **Add more games** using the template above

## Support

For issues or questions:
- Check `GAMES_README.md` for detailed documentation
- Review the code comments in each file
- Test API endpoints using browser dev tools

## File Locations Quick Reference

```
Navigation:     src/lib/menu-links.ts
Games Lobby:    src/app/(main)/games/page.tsx
Main Game:      src/app/(main)/games/perilous-path/page.tsx
Components:     src/components/games/
Game Logic:     src/lib/gameLogic.ts
API Routes:     src/app/api/games/
Models:         src/models/GameScore.ts
```

---

**🎮 Happy Gaming! The cognitive training system is ready to use.**
