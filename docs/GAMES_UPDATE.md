# Perilous Path Game - Updated Design

## Changes Made

### 1. Menu Navigation ✅
- **Moved "Games" out of Tools section**
- Now appears as a standalone menu item right below "Tools"
- Direct access to `/games`

### 2. Color Scheme ✅
- **Updated to match site theme**
- Primary color: `#FF6D5A` (coral/pink)
- Uses Tailwind CSS design tokens:
  - `bg-background` - Main background
  - `bg-card` - Card backgrounds
  - `text-foreground` - Main text
  - `text-muted-foreground` - Secondary text
  - `text-primary` - Accent color (coral)
  - `text-accent` - Secondary accent
  - `border-border` - Border colors

### 3. New Gameplay Mechanics ✅

#### How It Works:
1. **Preview Phase (2 seconds)**
   - Red obstacles flash on the grid
   - Two balls appear: green (start) and blue (end)
   - Player memorizes obstacle positions

2. **Drawing Phase**
   - Obstacles disappear
   - Player clicks and drags from green ball to blue ball
   - Path is drawn in real-time using coral/pink color
   - Must avoid hitting memorized obstacle positions

3. **Validation**
   - Path must start at green ball
   - Path must end at blue ball
   - Path cannot hit any obstacles
   - Path must be continuous (no diagonal moves)

4. **Progression**
   - Grid size increases every 4 levels (5x5 → 10x10)
   - Obstacle count increases with level
   - Time limit decreases (45s → 20s minimum)

### 4. Technical Implementation

#### New Game Logic Functions:
- `generateGameSetup()` - Creates obstacles and ball positions
- `findPath()` - A* pathfinding algorithm for optimal path
- `validateUserPath()` - Validates drawn path against rules
- `calculateScore()` - Includes path efficiency bonus

#### Updated Components:
- **Tile.tsx** - Now handles obstacles, balls, and path drawing
  - Mouse down/enter events for drawing
  - Visual states for obstacles, balls, and user path
  - Pulsing animations for obstacles during preview

- **Grid.tsx** - Updated for path drawing mechanics
  - Mouse event handling for drag-to-draw
  - Tracks user path in real-time

- **Game Page** - Complete rewrite
  - 2-second obstacle preview
  - Click-and-drag path drawing
  - Real-time path validation
  - Site color scheme throughout

### 5. Visual Design

#### Color Usage:
- **Green Ball** - Start position (`from-green-400 to-emerald-500`)
- **Blue Ball** - End position (`from-blue-400 to-blue-600`)
- **Red Obstacles** - During preview (`from-red-500 to-rose-600`)
- **User Path** - Coral/pink (`from-primary to-accent`)
- **UI Elements** - Site theme colors

#### Animations:
- Obstacles pulse during 2-second preview
- Balls appear with spring animation
- Path draws smoothly as user drags
- Confetti uses coral colors on success

### 6. Game Flow

```
Start Game
    ↓
Preview Phase (2s)
- Show obstacles (red, pulsing)
- Show start ball (green)
- Show end ball (blue)
    ↓
Playing Phase
- Hide obstacles
- User draws path (click & drag)
- Real-time visual feedback
    ↓
Validation
- Check path validity
- Calculate score
    ↓
Success → Next Level
Failure → Try Again
```

## Key Features

### ✅ Obstacle-Based Gameplay
- Obstacles flash for 2 seconds
- Player must remember positions
- Draw path avoiding obstacles

### ✅ Path Drawing Mechanics
- Click and drag from green to blue
- Continuous path drawing
- No diagonal moves allowed
- Visual feedback in real-time

### ✅ Progressive Difficulty
- Starts at 5x5 grid
- Grows to 10x10
- More obstacles each level
- Less time per level

### ✅ Site Color Integration
- Coral/pink primary color
- Matches NeuroFlow branding
- Consistent with site theme
- Dark/light mode compatible

### ✅ Smart Validation
- Path must connect start to end
- Cannot hit obstacles
- Must be continuous
- Orthogonal moves only

## File Changes

### Modified Files:
1. `/src/lib/menu-links.ts` - Menu structure
2. `/src/lib/gameLogic.ts` - Complete rewrite for new mechanics
3. `/src/components/games/Tile.tsx` - Updated for obstacles and balls
4. `/src/components/games/Grid.tsx` - Path drawing support
5. `/src/app/(main)/games/page.tsx` - Updated colors and description
6. `/src/app/(main)/games/perilous-path/page.tsx` - Complete rewrite

### API Routes (Unchanged):
- `/api/games/score` - Still works for saving scores
- `/api/games/leaderboard` - Still works for rankings

## Testing Checklist

- [x] Menu shows "Games" outside Tools section
- [x] Game uses site colors (coral/pink)
- [x] Obstacles flash for 2 seconds
- [x] Two balls appear (green and blue)
- [x] Path drawing works (click and drag)
- [x] Path validates correctly
- [x] Obstacles block invalid paths
- [x] Level progression works
- [x] Scoring system functional
- [x] Leaderboard updates
- [x] Sound effects play
- [x] Confetti on success
- [x] Responsive on mobile

## How to Play

1. **Navigate**: Click "Games" in the left menu
2. **Start**: Click "Start Game" button
3. **Memorize**: Watch obstacles flash for 2 seconds
4. **Draw**: Click and drag from green ball to blue ball
5. **Avoid**: Don't hit the memorized obstacle positions
6. **Win**: Complete the path to advance to next level

## Scoring

- **Base Score**: Level × 100
- **Time Bonus**: Up to 50 points for speed
- **Efficiency Bonus**: Up to 100 points for shortest path
- **Stars**: 1-3 based on time and accuracy

## Future Enhancements

- [ ] Touch support for mobile drawing
- [ ] Hint system (show one obstacle)
- [ ] Multiple difficulty modes
- [ ] Daily challenges
- [ ] Multiplayer races
- [ ] Custom grid sizes
- [ ] Obstacle patterns (shapes, letters)
- [ ] Power-ups (extra time, path preview)

---

**Game is now fully functional with the new obstacle-based path drawing mechanics and site color scheme!**
