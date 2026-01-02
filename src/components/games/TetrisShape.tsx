import { ShapeType } from '@/lib/memoryMatchLogic';

interface TetrisShapeProps {
  shapeType: string;
  color: string;
  size?: number;
  rotation?: number;
}

export default function TetrisShape({ shapeType, color, size = 80, rotation = 0 }: TetrisShapeProps) {
  const blockSize = size / 4; // Each shape fits in a 4x4 grid
  const borderWidth = Math.max(2, blockSize / 8);
  
  // Define block positions for each shape type (in 4x4 grid coordinates)
  const shapePatterns: Record<string, [number, number][]> = {
    'horizontal-2': [[1, 0], [1, 1]], // Two blocks horizontal
    'l-shape': [[0, 0], [1, 0], [1, 1]], // L-shaped (3 blocks)
    'square-4': [[0, 0], [0, 1], [1, 0], [1, 1]], // 2x2 square
    't-shape': [[0, 1], [1, 0], [1, 1], [1, 2]], // T-shaped (4 blocks)
    'z-shape-left': [[0, 0], [1, 0], [1, 1], [2, 1]], // Z-shaped left
    'z-shape-right': [[0, 1], [1, 0], [1, 1], [2, 0]], // Z-shaped right
    'l-reverse': [[0, 1], [1, 1], [1, 0]], // Reverse L-shape
    'vertical-2': [[0, 1], [1, 1]], // Two blocks vertical
    'l-small': [[0, 0], [1, 0], [1, 1]], // Small L (3 blocks)
  };
  
  const blocks = shapePatterns[shapeType] || shapePatterns['square-4'];
  
  // Calculate bounding box for centering
  const minRow = Math.min(...blocks.map(([r]) => r));
  const maxRow = Math.max(...blocks.map(([r]) => r));
  const minCol = Math.min(...blocks.map(([, c]) => c));
  const maxCol = Math.max(...blocks.map(([, c]) => c));
  
  const shapeWidth = (maxCol - minCol + 1) * blockSize;
  const shapeHeight = (maxRow - minRow + 1) * blockSize;
  
  // Center offset
  const offsetX = (size - shapeWidth) / 2 - minCol * blockSize;
  const offsetY = (size - shapeHeight) / 2 - minRow * blockSize;
  
  // Lighter shade for highlight effect
  const lighterColor = adjustColor(color, 40);
  const darkerColor = adjustColor(color, -30);
  
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <g transform={`rotate(${rotation} ${size / 2} ${size / 2})`}>
      {blocks.map(([row, col], index) => {
        const x = col * blockSize + offsetX;
        const y = row * blockSize + offsetY;
        
        return (
          <g key={index}>
            {/* Main block */}
            <rect
              x={x}
              y={y}
              width={blockSize}
              height={blockSize}
              fill={color}
              stroke={darkerColor}
              strokeWidth={borderWidth}
              rx={blockSize / 8}
            />
            
            {/* Top highlight */}
            <rect
              x={x + borderWidth}
              y={y + borderWidth}
              width={blockSize - borderWidth * 2}
              height={blockSize / 3}
              fill={lighterColor}
              opacity={0.4}
              rx={blockSize / 12}
            />
            
            {/* Inner border for 3D effect */}
            <rect
              x={x + borderWidth}
              y={y + borderWidth}
              width={blockSize - borderWidth * 2}
              height={blockSize - borderWidth * 2}
              fill="none"
              stroke={lighterColor}
              strokeWidth={borderWidth / 2}
              opacity={0.3}
              rx={blockSize / 10}
            />
          </g>
        );
      })}
      </g>
    </svg>
  );
}

// Helper function to adjust color brightness
function adjustColor(color: string, amount: number): string {
  const hex = color.replace('#', '');
  const r = Math.max(0, Math.min(255, parseInt(hex.substring(0, 2), 16) + amount));
  const g = Math.max(0, Math.min(255, parseInt(hex.substring(2, 4), 16) + amount));
  const b = Math.max(0, Math.min(255, parseInt(hex.substring(4, 6), 16) + amount));
  
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}
