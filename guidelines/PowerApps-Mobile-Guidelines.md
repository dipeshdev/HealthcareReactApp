# PowerApps Mobile Design Guidelines

This document outlines the design principles and implementation guidelines for making the Mater At-Home Mobile App compatible with PowerApps mobile design patterns.

## Core Design Principles

### 1. Mobile-First Responsive Design
- Maximum container width of 428px (centered on larger screens)
- Touch-friendly minimum target sizes of 44px × 44px
- Optimized for portrait orientation
- Safe area considerations for iOS/Android devices

### 2. Touch-Optimized Interactions
- **Minimum Touch Targets**: 44px × 44px minimum for all interactive elements
- **Button Heights**: 48px minimum for primary actions, 44px for secondary
- **Input Fields**: 48px height for better touch accessibility
- **Spacing**: 12px minimum between interactive elements

### 3. PowerApps-Compatible Components

#### Buttons
- **Primary Button**: `.touch-button` class with minimum 48px height
- **Secondary Button**: Outline style with 44px minimum height
- **Active States**: Scale down to 98% on touch for feedback
- **Focus States**: 2px outline in Mater blue color

#### Form Elements
- **Input Fields**: 48px height, 16px base font size, 2px border
- **Labels**: 16px font size, medium weight, 12px margin bottom
- **Select Dropdowns**: 48px height, consistent styling with inputs
- **Required Fields**: Red asterisk indicator before label text

#### Cards
- **Border Radius**: 12px for modern appearance
- **Shadow**: Subtle drop shadow (0 2px 8px rgba(0,0,0,0.08))
- **Spacing**: 12px margin between cards
- **Padding**: 24px internal padding

### 4. Layout Patterns

#### Navigation
- **Header Height**: 56px minimum
- **Menu Items**: 56px height with 16px padding
- **Icons**: 24px size for menu items, 20px for buttons
- **Safe Areas**: Padding for device notches and home indicators

#### Content Areas
- **Horizontal Padding**: 16px on mobile screens
- **Vertical Spacing**: 24px between major sections
- **Form Spacing**: 24px between form groups, 12px between fields

### 5. Typography Scale

```css
/* PowerApps Mobile Typography */
- Base font size: 14px (root)
- Form labels: 16px, font-weight: 500
- Input text: 16px, font-weight: 400
- Button text: 16px, font-weight: 500
- Card titles: 18px, font-weight: 500
- Page headers: 20px, font-weight: 500
```

### 6. Color System

#### Primary Colors
- **Mater Blue**: `#1e3a8a` (primary actions, headers)
- **Mater Teal**: `#14b8a6` (accent, secondary actions)
- **Background**: `#f9fafb` (light gray for app background)
- **Card Background**: `#ffffff` (white for content cards)

#### Interactive States
- **Input Background**: `#f3f3f5` (light gray)
- **Border Default**: `rgba(0,0,0,0.1)` (light border)
- **Border Focus**: `#1e3a8a` (Mater blue, 2px width)
- **Badge Colors**: Semantic colors for status indicators

### 7. Accessibility Requirements

#### Focus Management
- Visible focus indicators on all interactive elements
- Logical tab order through form fields
- Screen reader accessible labels and descriptions

#### Touch Accessibility
- Minimum 44px touch targets
- Adequate spacing between interactive elements
- Clear visual feedback for touch interactions

### 8. PowerApps-Specific Utilities

#### CSS Classes
```css
.mobile-container { max-width: 428px; margin: 0 auto; }
.touch-target { min-width: 44px; min-height: 44px; }
.touch-button { min-height: 48px; padding: 12px 20px; }
.powerapps-card { margin-bottom: 12px; border-radius: 12px; }
.powerapps-focus:focus-visible { outline: 2px solid var(--mater-blue); }
.safe-top { padding-top: env(safe-area-inset-top); }
.safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
```

### 9. Form Design Patterns

#### Field Layout
- Stack fields vertically on mobile
- Use clear, descriptive labels
- Provide helpful placeholder text
- Group related fields with visual separation

#### Validation
- Inline validation for immediate feedback
- Clear error messaging
- Required field indicators (red asterisk)
- Success states for completed actions

### 10. Navigation Patterns

#### Side Menu
- Full-width overlay on mobile (max 320px)
- Touch-friendly menu items (56px height)
- Clear visual hierarchy
- Easy close/dismiss actions

#### Page Headers
- Consistent 56px height
- Centered page titles
- Left-aligned menu trigger
- Right-aligned contextual actions

## Implementation Notes

1. **Responsive Breakpoints**: Design mobile-first, enhance for larger screens
2. **Performance**: Optimize for mobile network conditions
3. **Battery Usage**: Minimize animations and heavy processing
4. **Offline Support**: Consider offline-first design patterns
5. **Data Entry**: Optimize for thumb-based navigation and input

## Testing Guidelines

- Test on various mobile device sizes (320px to 428px width)
- Verify touch target sizes meet accessibility standards
- Ensure forms work with mobile keyboards
- Test navigation patterns with one-handed usage
- Validate safe area handling on notched devices