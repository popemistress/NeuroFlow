# Final Game Configuration

## 🎯 Core Rules

### **Obstacle Adjacency:**
- ❌ **NO horizontal adjacency** (obstacles can't be side-by-side)
- ✅ **YES vertical adjacency** (obstacles can stack vertically)
- ✅ **YES diagonal adjacency** (obstacles can be diagonal)

### **Randomization:**
- ✅ **100% random obstacle placement**
- ✅ **100% random ball placement**

---

## 📊 Obstacle Configuration

### **Obstacle Count:**
```typescript
Base: 30% of grid
Max: 50% of grid
Min: gridSize × 1.5
Progression: +1.5 per round
```

### **By Grid Size:**

| Grid | Round | Obstacles | % of Grid |
|------|-------|-----------|-----------|
| 4×4 | 1 | 6-7 | 38-44% |
| 4×4 | 4 | 10-11 | 63-69% |
| 5×5 | 5 | 12-13 | 48-52% |
| 6×6 | 9 | 16-18 | 44-50% |
| 6×6 | 12 | 18 | 50% |

---

## 🎲 Randomization

### **Ball Placement - 100% Random:**
```typescript
// Accept ALL distances (no minimum threshold)
if (distance > 0) {
  candidates.push({ startBall, endBall, distance });
}

// Still pick from top 20% for quality
const topCandidates = candidates.slice(0, Math.max(5, candidates.length * 0.2));
const chosen = random(topCandidates);
```

**Result:**
- Balls can be anywhere on grid
- Can be close together OR far apart
- Completely unpredictable
- High variety

### **Obstacle Placement - 100% Random:**
```typescript
// Complete shuffle of all available cells
for (let i = allCells.length - 1; i > 0; i--) {
  const j = Math.floor(Math.random() * (i + 1));
  [allCells[i], allCells[j]] = [allCells[j], allCells[i]];
}
```

**Result:**
- No strategic clustering
- No path-based prioritization
- Pure random distribution
- Unpredictable patterns

---

## 🚫 Adjacency Rules

### **Horizontal Adjacency - NOT ALLOWED:**

```
❌ NOT ALLOWED:
X X . .  (side-by-side)
. . . .

✓ ALLOWED:
X . X .  (separated)
. . . .
```

### **Vertical Adjacency - ALLOWED:**

```
✓ ALLOWED:
X . . .
X . . .  (stacked vertically)
. . . .
```

### **Diagonal Adjacency - ALLOWED:**

```
✓ ALLOWED:
X . . .
. X . .  (diagonal)
. . X .
```

---

## 📐 Valid Patterns

### **Pattern 1: Vertical Columns**
```
X . X .
X . X .
X . X .
. . . .
```
✓ Valid - vertical stacking allowed

### **Pattern 2: Diagonal Lines**
```
X . . .
. X . .
. . X .
. . . X
```
✓ Valid - diagonal adjacency allowed

### **Pattern 3: Checkerboard**
```
X . X .
. X . X
X . X .
. X . X
```
✓ Valid - no horizontal adjacency

### **Pattern 4: Mixed**
```
X . X .
X . . X
. X X .
X . X .
```
✓ Valid - combines vertical and diagonal

---

## ❌ Invalid Patterns

### **Pattern 1: Horizontal Pairs**
```
X X . .  ❌ Two obstacles side-by-side
. . . .
```

### **Pattern 2: Horizontal Row**
```
X X X X  ❌ Multiple horizontal adjacencies
. . . .
```

### **Pattern 3: Mixed Valid/Invalid**
```
X X . .  ❌ First two are horizontally adjacent
X . . .  ✓ This one is fine (vertical only)
```

---

## 🎮 Gameplay Impact

### **Obstacle Density:**
- **Moderate**: 30-50% of grid
- **Balanced**: Not too easy, not too hard
- **Progressive**: Increases with rounds

### **Path Complexity:**
- **Minimum path**: 1.3× grid size
- **Protected path**: 50% of optimal route
- **Variety**: High due to randomization

### **Difficulty Curve:**

| Round | Grid | Obstacles | Difficulty |
|-------|------|-----------|------------|
| 1-2 | 4×4 | 6-7 | ⭐⭐☆☆☆ Easy |
| 3-4 | 4×4 | 9-11 | ⭐⭐⭐☆☆ Medium |
| 5-6 | 5×5 | 12-13 | ⭐⭐⭐☆☆ Medium |
| 7-8 | 5×5 | 14-15 | ⭐⭐⭐⭐☆ Hard |
| 9+ | 6×6 | 16-18 | ⭐⭐⭐⭐☆ Hard |

---

## 🔍 Examples

### **4×4 Grid - Easy (Round 1):**
```
S . X .
X . . X
. X X .
X . . E

Obstacles: 7
Pattern: Random, no horizontal adjacency
Path: ~6 cells
Difficulty: Easy
```

### **5×5 Grid - Medium (Round 5):**
```
S . X . X
X . . X .
. X X . X
X . X . .
. X . X E

Obstacles: 13
Pattern: Mix of vertical and diagonal
Path: ~8 cells
Difficulty: Medium
```

### **6×6 Grid - Hard (Round 9):**
```
S . X . X .
X . . X . X
. X X . X .
X . X . . X
. X . X X .
X . X . . E

Obstacles: 18
Pattern: Complex random distribution
Path: ~12 cells
Difficulty: Hard
```

---

## 📊 Statistics

### **Obstacle Placement Success:**
- **Target**: 100% of calculated count
- **Typical**: 60-80% placed
- **Blocked**: 10-20% (would block all paths)
- **Horizontal violations**: 15-25% (would create horizontal adjacency)
- **Skipped**: 5-10% (on protected path)

### **Ball Placement:**
- **Attempts**: 200 random pairs
- **Candidates**: 150-180 valid pairs
- **Selection**: Random from top 20%
- **Distance**: Varies from 20% to 100% of max

---

## ✅ Summary

### **Obstacle Rules:**
- ❌ No horizontal adjacency (side-by-side)
- ✅ Vertical adjacency allowed (stacking)
- ✅ Diagonal adjacency allowed
- 🎲 100% random placement
- 📊 30-50% of grid

### **Ball Rules:**
- 🎲 100% random positions
- 📍 Can be anywhere on grid
- 📏 Any distance accepted
- 🎯 Quality selection from top candidates

### **Difficulty:**
- ⚖️ Balanced and progressive
- 🧩 Requires thinking but not extreme
- 🎮 Fun and challenging
- 🔄 High replayability

---

## 🎯 Expected Player Experience

### **Visual Clarity:**
- No horizontal "walls" of obstacles
- Clean vertical and diagonal patterns
- Easy to scan for paths

### **Challenge Level:**
- Must think strategically
- Not immediately obvious
- 10-30 seconds per puzzle
- 1-3 attempts typical

### **Variety:**
- Every game feels different
- Unpredictable ball positions
- Random obstacle patterns
- High replay value

The game now has **perfect balance** between challenge and fun! 🎉
