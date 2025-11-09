# Cart Features Documentation

## Cart Animations

### 1. Floating Cart Button
- **Bounce Animation**: The cart badge bounces gently when items are present
- **Hover Effects**: Scale and transform animations on hover
- **Shopping cart icon rotation** on hover

### 2. Add to Cart Animations
- **Flying Item Animation**: Items visually "fly" to the cart when added
- **Button Press Effects**: Scale down on click, scale up on hover
- **Smooth transitions** for all interactions

### 3. Cart Items Animation
- **Slide-in Animation**: Cart items slide in from the top with staggered delays
- **Hover Effects**: Items slightly lift and background changes on hover
- **Quantity Change Animation**: Pulse effect when quantities are updated

### 4. Empty Cart State
- **Pulse Animation**: Shopping cart icon pulses when cart is empty
- **Slide-in Effects**: Text elements slide in with delays for smooth appearance

## Promo Code System

### Available Promo Codes

| Code | Type | Value | Description | Min Order | Max Discount |
|------|------|-------|-------------|-----------|--------------|
| COFFEE10 | Percentage | 10% | 10% off your order | $15 | None |
| NEWBIE | Percentage | 15% | 15% off for new customers | $20 | None |
| FLAT5 | Fixed | $5 | $5 off your order | $25 | None |
| BIGORDER | Percentage | 20% | 20% off orders over $50 | $50 | $15 |

### Promo Code Features

1. **Real-time Validation**: Codes are validated against minimum order requirements
2. **Visual Feedback**: Success/error states with appropriate animations
3. **Dynamic Pricing**: Total updates immediately when promo is applied/removed
4. **Promotional Banner**: Rotating banner showing available offers
5. **Hint System**: Shows available codes to users

### How to Use

1. Add items to cart (minimum order value required for some codes)
2. Open the cart by clicking the floating cart button
3. Enter a promo code in the "Promo Code" section
4. Click "Apply" or press Enter
5. See the discount applied to your total

### Animation Details

- **Promo Application**: Smooth fade-in animation when discount is applied
- **Price Updates**: Color changes and smooth transitions for price updates
- **Success States**: Green highlighting and check icons for applied promos
- **Banner Animations**: Rotating promotional content with smooth transitions

## Technical Implementation

### Key Files Modified/Created

1. **CartContext.tsx**: Enhanced with promo code state and logic
2. **FloatingCart.tsx**: Added animations and promo code UI
3. **Menu.tsx**: Added animated "Add to Cart" functionality
4. **PromoCodeBanner.tsx**: Rotating promotional banner
5. **CartFlyAnimation.tsx**: Flying item animation component
6. **tailwind.config.ts**: Custom animations and keyframes

### Custom Animations

- `bounce-gentle`: Softer bounce for cart badge
- `pulse-cart`: Gentle pulsing for empty cart state
- `slide-up`: Slide up animation for elements
- `fade-in`: Smooth fade-in transitions
- `fly-to-cart`: Item flying to cart animation

### Performance Considerations

- Animations use CSS transforms for better performance
- Timeouts properly cleaned up to prevent memory leaks
- Minimal re-renders with proper state management
- Optimized animation durations for smooth UX

## Future Enhancements

1. **Persistent Promo Codes**: Save applied codes in localStorage
2. **Time-limited Offers**: Countdown timers for promotional codes
3. **User-specific Codes**: Personalized discount codes
4. **Animation Presets**: Allow users to enable/disable animations
5. **Sound Effects**: Optional audio feedback for cart actions