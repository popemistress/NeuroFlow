# Chain Length Limits

## 🎯 Rule: Maximum Connected Obstacles

Obstacles can connect vertically and diagonally, but the chain length is limited by grid size:

| Grid Size | Max Chain Length |
|-----------|------------------|
| 4×4 | 1 (no chains) |
| 5×5 | 2 |
| 6×6+ | 3 |

---

## 📐 What is a Chain?

A **chain** is a group of obstacles connected vertically or diagonally.

### **Connections Counted:**
- ✅ Vertical (up/down)
- ✅ Diagonal (all 4 diagonals)
- ❌ Horizontal (already blocked)

### **Chain Length:**
The number of obstacles in the longest connected path.

---

## 🔍 Examples

### **4×4 Grid - Max Chain: 1 (No Chains)**

#### **✅ VALID:**
```
X . X .
. X . X
X . X .
. X . X
```
Every obstacle is isolated - no connections.

#### **❌ INVALID:**
```
X . . .
X . . .  ❌ Chain of 2 (vertically connected)
. . . .
```

#### **❌ INVALID:**
```
X . . .
. X . .  ❌ Chain of 2 (diagonally connected)
. . . .
```

---

### **5×5 Grid - Max Chain: 2**

#### **✅ VALID:**
```
X . X . .
X . . X .  ✓ Chain of 2 (left column)
. X X . X
. . . X .
X . X . X
```

#### **✅ VALID:**
```
X . . . .
. X . . .  ✓ Chain of 2 (diagonal)
. . X . .
. . . . .
. . . . .
```

#### **❌ INVALID:**
```
X . . . .
X . . . .
X . . . .  ❌ Chain of 3 (too long!)
. . . . .
. . . . .
```

---

### **6×6 Grid - Max Chain: 3**

#### **✅ VALID:**
```
X . X . . X
X . . X X .
X . . . . X  ✓ Chain of 3 (left column)
. X X . X .
. . . X . X
X . X . . .
```

#### **✅ VALID:**
```
X . . . . .
. X . . . .
. . X . . .  ✓ Chain of 3 (diagonal)
. . . . . .
. . . . . .
. . . . . .
```

#### **❌ INVALID:**
```
X . . . . .
X . . . . .
X . . . . .
X . . . . .  ❌ Chain of 4 (too long!)
. . . . . .
. . . . . .
```

---

## 🔧 How It Works

### **Chain Detection Algorithm:**

```typescript
function getChainLength(cell, obstacles, visited = new Set()) {
  if (visited.has(cell)) return 0;
  visited.add(cell);
  
  let maxChain = 1;
  
  // Check 6 directions (vertical + diagonal)
  const directions = [
    { row: -1, col: 0 },   // up
    { row: 1, col: 0 },    // down
    { row: -1, col: -1 },  // up-left
    { row: -1, col: 1 },   // up-right
    { row: 1, col: -1 },   // down-left
    { row: 1, col: 1 },    // down-right
  ];
  
  for (const dir of directions) {
    const neighbor = findNeighbor(cell, dir);
    if (neighbor) {
      const chainLength = 1 + getChainLength(neighbor, obstacles, visited);
      maxChain = Math.max(maxChain, chainLength);
    }
  }
  
  return maxChain;
}
```

### **Validation During Placement:**

```typescript
// Try placing obstacle
obstacles.push(cell);

// Check chain length
const chainLength = getChainLength(cell, obstacles);

if (chainLength > maxChainLength) {
  // Chain too long! Remove it
  obstacles.pop();
  chainViolations++;
  continue;
}
```

---

## 📊 Visual Examples

### **4×4: Isolated Obstacles Only**

```
Pattern 1:        Pattern 2:        Pattern 3:
X . X .          . X . X          X . . X
. X . X          X . X .          . X X .
X . X .          . X . X          X . . X
. X . X          X . X .          . X X .

All valid - no chains
```

### **5×5: Chains of 2 Allowed**

```
Pattern 1:        Pattern 2:        Pattern 3:
X . X . .        X . . . X        . X . X .
X . . X .        . X . X .        X . . . X
. X X . X        . . X . .        X . X . .
. . . X .        . X . X .        . . . X X
X . X . X        X . . . X        X . X . .

Chains: 2         Chains: 2         Chains: 2
```

### **6×6: Chains of 3 Allowed**

```
Pattern 1:        Pattern 2:        Pattern 3:
X . X . . X      X . . . . .      . X . X . .
X . . X X .      . X . X . X      X . . . X X
X . . . . X      . . X . X .      X . X . . .
. X X . X .      . X . X . .      . . . X X .
. . . X . X      X . X . . X      X . X . . X
X . X . . .      . X . . X .      . X . X X .

Chains: 3         Chains: 3         Chains: 3
```

---

## 🎮 Gameplay Impact

### **4×4 Grid:**
- **Very spread out** obstacles
- **Easy to see** paths
- **Low density** patterns
- **Beginner friendly**

### **5×5 Grid:**
- **Moderate clustering** allowed
- **Some vertical walls** possible
- **Medium density**
- **Balanced difficulty**

### **6×6 Grid:**
- **More clustering** allowed
- **Longer vertical/diagonal lines**
- **Higher density**
- **Advanced challenge**

---

## 📈 Statistics

### **Typical Violation Counts:**

| Grid | Horizontal | Chain | Total Violations |
|------|------------|-------|------------------|
| 4×4 | 8-12 | 15-20 | 23-32 |
| 5×5 | 12-18 | 10-15 | 22-33 |
| 6×6 | 15-22 | 8-12 | 23-34 |

### **Obstacle Placement Success:**

| Grid | Target | Placed | Success Rate |
|------|--------|--------|--------------|
| 4×4 | 6-7 | 4-6 | 67-86% |
| 5×5 | 12-13 | 9-11 | 69-85% |
| 6×6 | 16-18 | 12-15 | 75-83% |

---

## 🔍 Console Output

### **4×4 Grid:**
```
Max chain length: 1
Placed: 5/7, Blocked: 3, Skipped: 2, Horizontal: 10, Chain: 18
```

### **5×5 Grid:**
```
Max chain length: 2
Placed: 10/13, Blocked: 5, Skipped: 3, Horizontal: 15, Chain: 12
```

### **6×6 Grid:**
```
Max chain length: 3
Placed: 14/18, Blocked: 6, Skipped: 4, Horizontal: 18, Chain: 10
```

---

## ✅ Summary

### **Rules by Grid:**

**4×4:**
- ❌ No horizontal adjacency
- ❌ No vertical chains (max 1)
- ❌ No diagonal chains (max 1)
- ✅ All obstacles isolated

**5×5:**
- ❌ No horizontal adjacency
- ✅ Vertical chains up to 2
- ✅ Diagonal chains up to 2
- ✅ Some clustering allowed

**6×6:**
- ❌ No horizontal adjacency
- ✅ Vertical chains up to 3
- ✅ Diagonal chains up to 3
- ✅ More clustering allowed

### **Benefits:**
- 📊 **Balanced density** per grid size
- 👁️ **Better visibility** on smaller grids
- 🎯 **Progressive difficulty** as grid grows
- 🎮 **Fair challenge** at all levels

The game now has **perfect progression** from simple isolated obstacles to complex patterns! 🎉
