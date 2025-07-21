/**
 * VideoWall Component - Fixed-size container with draggable splitters for CCTV feeds
 */

import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Camera } from 'lucide-react';

interface VideoWallItem {
  id: string;
  title: string;
  location?: string;
  originalLocation?: string; // English location name for image lookup
  status?: 'online' | 'offline' | 'warning';
  content?: React.ReactNode;
}

interface VideoWallProps {
  items: VideoWallItem[];
  height?: string;
  className?: string;
  onItemClick?: (item: VideoWallItem) => void;
  onItemRemove?: (itemId: string) => void;
  showRemoveButtons?: boolean;
}

interface GridLayout {
  rows: number;
  cols: number;
  cellSizes: number[][];
}

export const VideoWall: React.FC<VideoWallProps> = ({
  items,
  height = '',
  className = '',
  onItemClick,
  onItemRemove,
  showRemoveButtons = false
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastUpdateTime = useRef<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  // Helper function to get mockup image path from location
  const getMockupImagePath = (originalLocation?: string) => {
    if (!originalLocation) return null;
    // Convert location to match image filename format
    return `/${originalLocation}.png`;
  };
  const [dragInfo, setDragInfo] = useState<{
    type: 'horizontal' | 'vertical';
    index: number;
    row?: number; // Row index for vertical splitters
    startPos: number;
  } | null>(null);

  // Track row heights for horizontal resizing (only used for 2-camera layout)
  const [rowHeights, setRowHeights] = useState<number[]>([50, 50]); // Default 50/50 split

  // Helper function to create a grid layout with proper cell sizing
  const createLayoutGrid = useCallback((rows: number, cols: number, itemCount: number): GridLayout => {
    const cellSizes: number[][] = [];
    const baseWidth = 100 / cols;
    let remainingItems = itemCount;
    
    for (let row = 0; row < rows; row++) {
      const rowSizes: number[] = [];
      const itemsInThisRow = Math.min(cols, remainingItems);
      
      if (itemsInThisRow === 0) {
        // Empty row
        for (let col = 0; col < cols; col++) {
          rowSizes.push(0);
        }
      } else if (itemsInThisRow === cols) {
        // Full row
        for (let col = 0; col < cols; col++) {
          rowSizes.push(baseWidth);
        }
      } else {
        // Partial row - center the items and expand them to fill available space
        const expandedWidth = 100 / itemsInThisRow;
        for (let col = 0; col < cols; col++) {
          if (col < itemsInThisRow) {
            rowSizes.push(expandedWidth);
          } else {
            rowSizes.push(0);
          }
        }
      }
      
      cellSizes.push(rowSizes);
      remainingItems -= itemsInThisRow;
    }
    
    return { rows, cols, cellSizes };
  }, []);

  // Calculate optimal grid layout - fills space efficiently for any number of cameras
  const getOptimalLayout = useCallback((itemCount: number): GridLayout => {
    if (itemCount === 0 || itemCount === 1) return { rows: 1, cols: 1, cellSizes: [[100]] };
    
    // Special case for 2 cameras: one on top, one on bottom (vertical layout)
    if (itemCount === 2) {
      return {
        rows: 2,
        cols: 1,
        cellSizes: [
          [100],    // Top row: 1 camera at 100% width
          [100]     // Bottom row: 1 camera at 100% width
        ]
      };
    }
    
    // Special case for 3 cameras: 2 on top, 1 centered below (2+1 layout)
    if (itemCount === 3) {
      return {
        rows: 2,
        cols: 2,
        cellSizes: [
          [50, 50],    // Top row: 2 cameras at 50% width each
          [100]         // Bottom row: 1 camera at 70% width (centered for better visual balance)
        ]
      };
    }
    
    // For 4+ cameras, calculate the most space-efficient layout
    // Find the layout that minimizes aspect ratio distortion and empty space
    let bestLayout: GridLayout = { rows: 1, cols: itemCount, cellSizes: [] };
    let bestWastedSpace = Infinity;
    
    // Try different row/column combinations
    for (let rows = 1; rows <= Math.ceil(Math.sqrt(itemCount)) + 1; rows++) {
      const cols = Math.ceil(itemCount / rows);
      const totalCells = rows * cols;
      const wastedSpace = totalCells - itemCount;
      
      // Prefer layouts with less wasted space and more balanced aspect ratios
      const aspectRatio = cols / rows;
      const aspectRatioPenalty = Math.abs(aspectRatio - 1.5); // Prefer ~1.5:1 ratio for screens
      const score = wastedSpace + aspectRatioPenalty * 0.5;
      
      if (score < bestWastedSpace || (score === bestWastedSpace && aspectRatio < (bestLayout.cols / bestLayout.rows))) {
        bestWastedSpace = score;
        bestLayout = createLayoutGrid(rows, cols, itemCount);
      }
    }
    
    return bestLayout;
  }, [createLayoutGrid]);

  const [layout, setLayout] = useState<GridLayout>(() => getOptimalLayout(items.length));

  // Update layout when items change
  useEffect(() => {
    setLayout(getOptimalLayout(items.length));
  }, [items.length, getOptimalLayout]);

  // Handle mouse events for dragging splitters
  const handleMouseDown = useCallback((
    e: React.MouseEvent,
    type: 'horizontal' | 'vertical',
    index: number,
    row?: number
  ) => {
    e.preventDefault();
    setIsDragging(true);
    setDragInfo({
      type,
      index,
      row,
      startPos: type === 'horizontal' ? e.clientY : e.clientX
    });
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !dragInfo || !containerRef.current) return;

    // Throttle updates to improve performance
    const now = Date.now();
    if (now - lastUpdateTime.current < 16) return; // ~60fps
    lastUpdateTime.current = now;

    const rect = containerRef.current.getBoundingClientRect();
    const { type, index, row } = dragInfo;

    if (type === 'vertical' && row !== undefined) {
      // Vertical splitter: only affect the specific row where the splitter is located
      const currentRowSizes = layout.cellSizes[row];
      if (!currentRowSizes || currentRowSizes[index] === undefined || currentRowSizes[index + 1] === undefined) {
        return;
      }
      
      // Calculate relative position within the row
      const mouseX = e.clientX - rect.left;
      const containerWidth = rect.width;
      
      // Calculate current left edge of this cell
      const cellLeftOffset = currentRowSizes.slice(0, index).reduce((sum, size) => sum + size, 0);
      const cellRightOffset = cellLeftOffset + currentRowSizes[index] + currentRowSizes[index + 1];
      
      // Convert to pixel positions
      const cellLeftPx = (cellLeftOffset / 100) * containerWidth;
      const cellRightPx = (cellRightOffset / 100) * containerWidth;
      
      // Calculate new split position (percentage within the two cells)
      const newSplitPx = Math.max(cellLeftPx + 20, Math.min(cellRightPx - 20, mouseX)); // 20px minimum
      const newSplitPercent = (newSplitPx / containerWidth) * 100;
      
      // Calculate new sizes for the two adjacent cells
      const totalWidth = currentRowSizes[index] + currentRowSizes[index + 1];
      const newLeftSize = newSplitPercent - cellLeftOffset;
      const newRightSize = totalWidth - newLeftSize;
      
      // Enforce minimum sizes (10% of total width)
      const minSize = Math.max(5, totalWidth * 0.1);
      if (newLeftSize < minSize || newRightSize < minSize) {
        return;
      }
      
      // Update only the specific row
      const newSizes = [...layout.cellSizes];
      newSizes[row] = [...currentRowSizes];
      newSizes[row][index] = newLeftSize;
      newSizes[row][index + 1] = newRightSize;
      
      setLayout(prev => ({ ...prev, cellSizes: newSizes }));
      
    } else if (type === 'horizontal' && items.length === 2) {
      // Horizontal splitter: only works for 2-camera layout
      const mouseY = e.clientY - rect.top;
      const containerHeight = rect.height;
      const newSplitPercent = (mouseY / containerHeight) * 100;
      
      // Enforce minimum sizes (20% each, max 80%)
      const minSize = 20;
      const maxSize = 80;
      const clampedPercent = Math.max(minSize, Math.min(maxSize, newSplitPercent));
      
      // Update row heights
      const newRowHeights = [clampedPercent, 100 - clampedPercent];
      setRowHeights(newRowHeights);
    }
  }, [isDragging, dragInfo, layout, items.length]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
    setDragInfo(null);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = dragInfo?.type === 'vertical' ? 'col-resize' : 'row-resize';
      document.body.style.userSelect = 'none';
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp, dragInfo]);

  // Render grid items
  const renderGridItems = () => {
    const gridItems: React.ReactNode[] = [];
    let itemIndex = 0;

    for (let row = 0; row < layout.rows; row++) {
      let colOffset = 0;
      const rowCells = layout.cellSizes[row] || [];
      
      // Special handling for 3-camera layout: center the single camera in bottom row
      const isThreeCameraBottomRow = items.length === 3 && row === 1 && rowCells.length === 1;
      // Special handling for 2-camera layout: each camera takes full width in its row
      const isTwoCameraLayout = items.length === 2;
      
      for (let col = 0; col < layout.cols; col++) {
        if (itemIndex >= items.length) break;
        
        const cellWidth = layout.cellSizes[row]?.[col] || 0;
        if (cellWidth === 0) continue;

        const item = items[itemIndex];
        const imagePath = getMockupImagePath(item.originalLocation || item.location);
        
        // Calculate left position - center single camera in bottom row for 3-camera layout
        let leftPosition = colOffset;
        if (isThreeCameraBottomRow) {
          leftPosition = (100 - cellWidth) / 2; // Center the single camera
        }
        
        gridItems.push(
          <div
            key={item.id}
            className="relative bg-gray-900 rounded-md overflow-hidden group transition-all"
            style={{
              position: 'absolute',
              left: `${leftPosition}%`,
              top: isTwoCameraLayout ? `${rowHeights.slice(0, row).reduce((sum, h) => sum + h, 0)}%` : `${(row / layout.rows) * 100}%`,
              width: `${cellWidth}%`,
              height: isTwoCameraLayout ? `${rowHeights[row]}%` : `${100 / layout.rows}%`,
              padding: '2px'
            }}
            onClick={() => onItemClick?.(item)}
          >
            {/* Camera feed content */}
            <div className="w-full h-full bg-gray-800 flex items-center justify-center rounded overflow-hidden relative">
              {/* Mockup image or placeholder */}
              {imagePath ? (
                <img
                  src={imagePath}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to placeholder if image fails to load
                    e.currentTarget.style.display = 'none';
                  }}
                />
              ) : null}
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              
              {/* Fallback placeholder when no image or image fails */}
              {!imagePath && (
                <div className="text-white text-center z-20">
                  <Camera className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm font-medium">{item.title}</p>
                </div>
              )}
              
              {/* Main content */}
              {item.content}
              
              {/* Location label - moved to upper left */}
              {item.location && (
                <div className="absolute top-2 left-2 text-white z-30">
                  <div className="bg-black/55 rounded-md px-2.5 py-2">
                    <span className="text-lg font-medium text-gray-100">{item.location}</span>
                  </div>
                </div>
              )}
              
              {/* Status indicator */}
              <div className="absolute top-2 right-10 z-30">
                <div className={`w-2 h-2 rounded-full ${
                  item.status === 'online' ? 'bg-green-500' :
                  item.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                }`} />
              </div>

              {/* Remove button */}
              {showRemoveButtons && onItemRemove && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onItemRemove(item.id);
                  }}
                  className="absolute top-2 right-2 bg-black/70 rounded-full p-1 transition-all cursor-pointer hover:bg-red-600 z-30"
                  aria-label="Remove camera feed"
                >
                  <svg className="w-4.5 h-4.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        );

        // Add vertical splitter (between columns)
        // Don't add splitter in bottom row for 3-camera layout (single centered camera)
        // Don't add splitter for 2-camera layout (vertical layout, no columns to split)
        const shouldShowVerticalSplitter = col < layout.cols - 1 && 
          layout.cellSizes[row]?.[col + 1] > 0 && 
          !(items.length === 3 && row === 1) && // Skip splitter in bottom row for 3-camera layout
          !isTwoCameraLayout; // Skip splitter for 2-camera layout
          
        if (shouldShowVerticalSplitter) {
          gridItems.push(
            <div
              key={`vsplitter-${row}-${col}`}
              className={`absolute cursor-col-resize z-40 transition-colors group ${
                isDragging && dragInfo?.type === 'vertical' && dragInfo?.row === row && dragInfo?.index === col
                  ? 'bg-blue-500' 
                  : 'bg-gray-300 hover:bg-blue-400'
              }`}
              style={{
                left: `${colOffset + cellWidth}%`,
                top: isTwoCameraLayout ? `${rowHeights.slice(0, row).reduce((sum, h) => sum + h, 0)}%` : `${(row / layout.rows) * 100}%`,
                width: '3px',
                height: isTwoCameraLayout ? `${rowHeights[row]}%` : `${100 / layout.rows}%`,
                marginLeft: '-1.5px'
              }}
              onMouseDown={(e) => handleMouseDown(e, 'vertical', col, row)}
            >
              {/* Visual indicator */}
              <div className="absolute inset-y-0 left-1/2 transform -translate-x-1/2 w-1 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          );
        }

        colOffset += cellWidth;
        itemIndex++;
      }
      
      // Add horizontal splitter (between rows) - always show but only functional for 2-camera layout
      if (row < layout.rows - 1) {
        const is2CameraLayout = items.length === 2;
        const topRowHeight = is2CameraLayout 
          ? rowHeights.slice(0, row + 1).reduce((sum, h) => sum + h, 0)
          : ((row + 1) / layout.rows) * 100;
        
        gridItems.push(
          <div
            key={`hsplitter-${row}`}
            className={`absolute z-40 transition-colors ${
              is2CameraLayout ? 'cursor-row-resize group' : 'cursor-default'
            } ${
              isDragging && dragInfo?.type === 'horizontal' && dragInfo?.index === row && is2CameraLayout
                ? 'bg-blue-500' 
                : is2CameraLayout 
                  ? 'bg-gray-300 hover:bg-blue-400'
                  : 'bg-gray-300'
            }`}
            style={{
              left: '0%',
              top: `${topRowHeight}%`,
              width: '100%',
              height: '3px',
              marginTop: '-1.5px'
            }}
            onMouseDown={is2CameraLayout ? (e) => handleMouseDown(e, 'horizontal', row) : undefined}
          >
            {/* Visual indicator - only show for 2-camera layout */}
            {is2CameraLayout && (
              <div className="absolute inset-x-0 top-1/2 transform -translate-y-1/2 h-1 bg-white/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            )}
          </div>
        );
      }
    }

    return gridItems;
  };

  return (
    <div
      ref={containerRef}
      className={`relative border border-gray-300 rounded-lg overflow-hidden ${className}`}
      style={{ height, minHeight: '300px' }}
    >
      {items.length === 0 ? (
        <div className="w-full h-full bg-gray-50 flex items-center justify-center">
          <div className="text-center text-gray-500">
            <Camera className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No camera feeds</p>
          </div>
        </div>
      ) : (
        renderGridItems()
      )}
    </div>
  );
};
