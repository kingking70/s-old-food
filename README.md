# Soul and Old Foods

A React Three Fiber website showcasing Singaporean traditional dishes and recipes with beautiful animations and interactive 3D elements.

## Features

- **Animated Title**: Beautiful gradient animated title with glowing effects
- **3D Background**: Interactive 3D starfield background using React Three Fiber
- **Interactive Dish Cards**: Expandable cards for each traditional Singaporean dish
- **Rich Content**: Each dish includes:
  - Detailed description
  - Complete ingredient list
  - Step-by-step recipe instructions
  - Historical background
  - Cultural significance
- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Smooth Animations**: Framer Motion animations for enhanced user experience

## Dishes Featured

1. **Hainanese Chicken Rice** - Singapore's national dish
2. **Laksa** - Rich coconut-based noodle soup
3. **Char Kway Teow** - Stir-fried flat rice noodles
4. **Satay** - Grilled meat skewers with peanut sauce
5. **Roti Prata** - Flaky Indian flatbread
6. **Bak Kut Teh** - Herbal pork rib soup

## Technologies Used

- React 18
- TypeScript
- React Three Fiber (3D graphics)
- Framer Motion (animations)
- CSS3 with modern features

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd s-old-food
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── DishCard.tsx      # Individual dish card component
│   └── DishCard.css      # Styles for dish cards
├── data/
│   └── dishes.ts         # Singaporean dishes data
├── types/
│   └── dish.ts           # TypeScript interfaces
├── App.tsx               # Main application component
├── App.css               # Main application styles
├── index.tsx             # Application entry point
└── index.css             # Global styles
```

## Customization

### Adding New Dishes

To add new dishes, edit `src/data/dishes.ts` and follow the `Dish` interface structure:

```typescript
{
  id: 'unique-id',
  name: 'Dish Name',
  description: 'Brief description',
  ingredients: ['ingredient 1', 'ingredient 2'],
  recipe: ['step 1', 'step 2'],
  history: 'Historical background',
  culturalSignificance: 'Cultural importance',
  color: '#HEXCODE' // Color for 3D model
}
```

### Modifying Styles

- Main styles: `src/App.css`
- Card styles: `src/components/DishCard.css`
- Global styles: `src/index.css`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
