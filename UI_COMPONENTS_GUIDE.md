# Reusable UI Components

This document explains the reusable UI components created for the Bangkok Traffic Dashboard.

## Core Components

### Button
**File**: `src/app/components/ui/Button.tsx`

A versatile button component with multiple variants and sizes.

**Props**:
- `variant`: 'primary' | 'secondary' | 'success' | 'danger' | 'warning'
- `size`: 'sm' | 'md' | 'lg'
- `fullWidth`: boolean - makes button take full width
- `icon`: ReactNode - displays icon before text
- `disabled`: boolean

**Usage**:
```tsx
<Button variant="primary" size="md" icon={<Plus />}>
  Add Timer
</Button>
```

### Card
**File**: `src/app/components/ui/Card.tsx`

A container component with consistent styling and color variants.

**Props**:
- `variant`: 'default' | 'blue' | 'yellow' | 'gray' | 'green' | 'red'
- `padding`: 'none' | 'sm' | 'md' | 'lg'
- `shadow`: 'none' | 'sm' | 'md' | 'lg'
- `border`: boolean

**Usage**:
```tsx
<Card variant="blue" border padding="md">
  <p>Content goes here</p>
</Card>
```

### CloseButton
**File**: `src/app/components/ui/CloseButton.tsx`

A reusable close/delete button with X icon.

**Props**:
- `onClick`: (e?: React.MouseEvent) => void
- `variant`: 'default' | 'danger' | 'warning'
- `size`: 'sm' | 'md' | 'lg'
- `title`: string - tooltip text

**Usage**:
```tsx
<CloseButton 
  onClick={() => onDelete(id)} 
  variant="danger" 
  title="Delete item"
/>
```

### SectionHeader
**File**: `src/app/components/ui/SectionHeader.tsx`

Consistent section headers with title, icon, and optional actions.

**Props**:
- `title`: string
- `icon`: ReactNode
- `action`: ReactNode - right-side action buttons
- `variant`: 'default' | 'blue' | 'yellow' | 'gray' | 'green' | 'red'

**Usage**:
```tsx
<SectionHeader
  title="Traffic Timers"
  icon={<Clock className="w-6 h-6" />}
  variant="blue"
  action={<Button>Add</Button>}
/>
```

### StatusIndicator
**File**: `src/app/components/ui/StatusIndicator.tsx`

Shows status with color-coded indicators.

**Props**:
- `status`: 'online' | 'offline' | 'warning' | 'heavy' | 'moderate' | 'light'
- `size`: 'sm' | 'md' | 'lg'
- `showText`: boolean
- `text`: string - custom text override
- `animate`: boolean - adds pulse animation

**Usage**:
```tsx
<StatusIndicator 
  status="online" 
  showText 
  animate 
  size="md" 
/>
```

## Specialized Components

### CameraFeed
**File**: `src/app/components/ui/CameraFeed.tsx`

Displays CCTV camera feed with status indicator.

**Props**:
- `title`: string
- `location`: string - camera location
- `status`: 'online' | 'offline' | 'warning'
- `showStatus`: boolean
- `onClick`: () => void

**Usage**:
```tsx
<CameraFeed
  title="CCTV Feed 1"
  location="Sathon Road"
  status="online"
  onClick={handleClick}
/>
```

### SuggestionCard
**File**: `src/app/components/ui/SuggestionCard.tsx`

Displays suggestions/notifications with priority levels.

**Props**:
- `text`: string
- `icon`: ReactNode
- `priority`: 'low' | 'medium' | 'high' | 'critical'
- `dismissible`: boolean
- `onDismiss`: () => void
- `onClick`: () => void

**Usage**:
```tsx
<SuggestionCard
  text="Consider alternative routes"
  icon={<MapPin />}
  priority="high"
  dismissible
  onDismiss={handleDismiss}
/>
```

### TrafficSignalItem
**File**: `src/app/components/ui/TrafficSignalItem.tsx`

Displays individual traffic signal status.

**Props**:
- `name`: string
- `status`: 'green' | 'yellow' | 'red' | 'flashing' | 'offline'
- `onClick`: () => void

**Usage**:
```tsx
<TrafficSignalItem
  name="Sathon-Naradhiwas"
  status="green"
  onClick={handleClick}
/>
```

## Benefits

1. **Consistency**: All components follow the same design patterns
2. **Reusability**: Components can be used across different sections
3. **Maintainability**: Changes to styling can be made in one place
4. **Type Safety**: Full TypeScript support with proper interfaces
5. **Accessibility**: Consistent hover states, focus management, and semantic HTML
6. **Responsive**: All components work on mobile and desktop

## Usage in Dashboard Sections

The dashboard sections now use these reusable components:

- **TimersSection**: Uses Card, SectionHeader, Button, CloseButton
- **CCTVFeedSection**: Uses Card, CameraFeed
- **SuggestionsSection**: Uses Card, SectionHeader, SuggestionCard
- **SignalStatusSection**: Uses Card, SectionHeader, StatusIndicator
- **MapSection**: Uses Card
- **TimerDisplay**: Uses Card, Button, CloseButton

This makes the codebase much more maintainable and the UI more consistent throughout the application.
