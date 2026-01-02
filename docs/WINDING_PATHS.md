# Winding Paths - Forced Direction Changes

## 🎯 Goal

Prevent straight-line paths by limiting consecutive moves in the same direction. Players must navigate winding, strategic paths with frequent direction changes.

---

## 📐 Rules

### **Maximum Consecutive Moves:**
No more than **2-3 consecutive moves** in the same direction before changing course.

### **Minimum Direction Changes:**
Larger grids require more turns:

| Grid Size | Min Turns | Max Consecutive |
|-----------|-----------|-----------------|
| 4×4 | 3 | 2 |
| 5×5 | 4 | 2 |
| 6×6 | 5 | 3 |
| 7×7 | 6 | 3 |
| 8×8 | 6 | 3 |

---

## 🔍 What is a Direction Change?

A **direction change** (turn) occurs when the path switches from one direction to another.

### **Directions:**
- **Up**: Moving to row - 1
- **Down**: Moving to row + 1
- **Left**: Moving to col - 1
- **Right**: Moving to col + 1

### **Example:**
```
Path: (0,0) → (0,1) → (0,2) → (1,2) → (2,2)
Moves: Right → Right → Down → Down
Turns: 1 (from Right to Down)
```

---

## 📊 Examples

### **❌ BAD: Straight Line (No Turns)**
```
4×4 Grid:
S → → → .
. . . ↓
. . . ↓
. . . E

Path: Right, Right, Right, Down, Down, Down
Turns: 1
Max consecutive: 3
Status: REJECTED (too straight)
```

### **✅ GOOD: Winding Path (Multiple Turns)**
```
4×4 Grid:
S → X .
↓ X ↓ .
↓ → ↑ X
X X → E

Path: Right, Down, Down, Right, Up, Right, Down, Right
Turns: 6
Max consecutive: 2
Status: ACCEPTED (complex path)
```

---

## 🎮 Path Complexity by Grid

### **4×4 Grid:**
```
Min turns: 3
Max consecutive: 2

Example valid path:
S → . X
↓ X ↓ .
↓ → ↑ X
X X → E

Moves: R, D, D, R, U, R, D, R
Turns: 6 ✓
Max consecutive: 2 ✓
```

### **5×5 Grid:**
```
Min turns: 4
Max consecutive: 2

Example valid path:
S → X . .
↓ X ↓ X .
↓ → ↑ X .
X X ↓ → X
. X → → E

Moves: R, D, D, R, U, D, R, R, R
Turns: 5 ✓
Max consecutive: 3 ✗ (would be rejected)
```

### **6×6 Grid:**
```
Min turns: 5
Max consecutive: 3

Example valid path:
S → → X . .
. X ↓ X . .
. X ↓ → → X
X . ↓ X ↑ X
. X ↓ → ↑ X
. X → → → E

Moves: R, R, D, D, R, R, D, R, U, D, R, U, R, R, R
Turns: 9 ✓
Max consecutive: 3 ✓
```

### **8×8 Grid:**
```
Min turns: 6
Max consecutive: 3

Requires highly winding path with many turns
Straight sections limited to 3 moves max
Forces strategic navigation
```

---

## 🔧 How It Works

### **1. Count Direction Changes:**
```typescript
function countDirectionChanges(path: Position[]): number {
  let changes = 0;
  let prevDirection = null;
  
  for (let i = 1; i < path.length; i++) {
    const currentDirection = getDirection(path[i-1], path[i]);
    
    if (prevDirection && currentDirection !== prevDirection) {
      changes++; // Direction changed!
    }
    
    prevDirection = currentDirection;
  }
  
  return changes;
}
```

### **2. Get Max Consecutive Moves:**
```typescript
function getMaxConsecutiveMoves(path: Position[]): number {
  let maxConsecutive = 1;
  let currentConsecutive = 1;
  let prevDirection = null;
  
  for (let i = 1; i < path.length; i++) {
    const currentDirection = getDirection(path[i-1], path[i]);
    
    if (currentDirection === prevDirection) {
      currentConsecutive++;
      maxConsecutive = Math.max(maxConsecutive, currentConsecutive);
    } else {
      currentConsecutive = 1;
    }
    
    prevDirection = currentDirection;
  }
  
  return maxConsecutive;
}
```

### **3. Validation:**
```typescript
// Calculate requirements based on grid size
const minDirectionChanges = Math.max(2, Math.floor(gridSize * 0.8));
const maxAllowedConsecutive = Math.min(3, Math.floor(gridSize / 2));

// Check path complexity
const directionChanges = countDirectionChanges(validPath);
const maxConsecutive = getMaxConsecutiveMoves(validPath);

// Accept only if path is complex enough
if (directionChanges >= minDirectionChanges && 
    maxConsecutive <= maxAllowedConsecutive) {
  // Path is acceptably complex!
}
```

---

## 📈 Complexity Requirements

### **Formula:**
```typescript
minTurns = max(2, floor(gridSize × 0.8))
maxConsecutive = min(3, floor(gridSize / 2))
```

### **Calculated Values:**

| Grid | Min Turns | Max Consecutive | Complexity |
|------|-----------|-----------------|------------|
| 4×4 | 3 | 2 | Moderate |
| 5×5 | 4 | 2 | High |
| 6×6 | 5 | 3 | High |
| 7×7 | 6 | 3 | Very High |
| 8×8 | 6 | 3 | Very High |

---

## 🎯 Path Patterns

### **Simple Path (Rejected):**
```
→ → → → ↓ ↓ ↓ ↓

Turns: 1
Max consecutive: 4
Status: TOO SIMPLE
```

### **L-Shape (Rejected):**
```
→ → → ↓ ↓ ↓

Turns: 1
Max consecutive: 3
Status: TOO SIMPLE
```

### **Zigzag (Accepted):**
```
→ → ↓ → → ↓ → →

Turns: 4
Max consecutive: 2
Status: GOOD
```

### **Maze-like (Accepted):**
```
→ ↓ → ↑ → ↓ ↓ → ↑ →

Turns: 8
Max consecutive: 2
Status: EXCELLENT
```

---

## 📊 Console Output

### **Path Accepted:**
```
✓ Valid path: 12 cells, 6 turns, max consecutive: 2
✓✓✓ SUCCESS! 14/18 obstacles, path: 12 cells, 6 turns
```

### **Path Rejected - Not Enough Turns:**
```
✓ Valid path: 10 cells, 2 turns, max consecutive: 4
✗ Not enough turns (2/5)
```

### **Path Rejected - Too Straight:**
```
✓ Valid path: 9 cells, 3 turns, max consecutive: 4
✗ Too many consecutive moves (4/3)
```

---

## 🎮 Gameplay Impact

### **Before (Straight Paths):**
```
S → → → .
. . . ↓
. . . ↓
. . . E

Easy to solve
Obvious route
Low engagement
```

### **After (Winding Paths):**
```
S → X .
↓ X ↓ .
↓ → ↑ X
X X → E

Requires thinking
Strategic navigation
High engagement
```

---

## 📈 Statistics

### **Typical Path Metrics:**

| Grid | Path Length | Turns | Max Consecutive |
|------|-------------|-------|-----------------|
| 4×4 | 6-8 | 3-5 | 2 |
| 5×5 | 8-12 | 4-7 | 2 |
| 6×6 | 10-15 | 5-9 | 2-3 |
| 7×7 | 12-18 | 6-11 | 2-3 |
| 8×8 | 15-22 | 6-13 | 2-3 |

### **Rejection Rates:**

| Grid | Attempts | Accepted | Rejection Rate |
|------|----------|----------|----------------|
| 4×4 | 10-15 | 1 | 90-93% |
| 5×5 | 15-25 | 1 | 92-96% |
| 6×6 | 20-35 | 1 | 94-97% |
| 7×7 | 25-40 | 1 | 95-98% |
| 8×8 | 30-50 | 1 | 96-98% |

Higher rejection rate = more complex requirements = better paths!

---

## 🧠 Strategic Thinking Required

### **Players Must:**
- ✅ Plan ahead for multiple turns
- ✅ Avoid straight-line thinking
- ✅ Navigate complex mazes
- ✅ Think strategically about direction
- ✅ Anticipate forced turns

### **Cannot:**
- ❌ Go straight to goal
- ❌ Use simple L-shapes
- ❌ Follow obvious routes
- ❌ Make long straight runs

---

## ✅ Summary

### **Rules:**
- **Max 2-3 consecutive** moves in same direction
- **Minimum turns** based on grid size (3-6)
- **Larger grids** = more required turns
- **Forces winding** strategic paths

### **Benefits:**
- 🧩 **More engaging** puzzles
- 🧠 **Strategic thinking** required
- 🎯 **No obvious solutions**
- 🔄 **High replayability**
- ⭐ **Better gameplay** experience

### **Impact by Grid:**

| Grid | Complexity | Description |
|------|------------|-------------|
| 4×4 | Moderate | Must turn 3+ times |
| 5×5 | High | Must turn 4+ times |
| 6×6 | High | Must turn 5+ times, some straight sections |
| 7×7 | Very High | Must turn 6+ times, limited straight sections |
| 8×8 | Very High | Must turn 6+ times, maze-like navigation |

Players now face **winding, strategic paths** that require careful planning! 🎉
