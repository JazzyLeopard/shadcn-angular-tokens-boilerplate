# shadcn/ui + Angular Design Tokens Boilerplate

A comprehensive Next.js boilerplate with all available shadcn/ui components integrated with Angular design tokens.

## 🚀 Features

- ✅ **Complete shadcn/ui component library**
- ✅ **Angular design tokens integration**
- ✅ **TypeScript support**
- ✅ **Tailwind CSS v4**
- ✅ **Source Sans Pro typography**
- ✅ **Modern UI patterns**
- ✅ **Accessibility focused**
- ✅ **Ready for prototyping**

## 📦 Included Components

### Layout & Navigation
- **Card** - Content containers
- **Separator** - Visual dividers
- **Breadcrumb** - Navigation hierarchy
- **Sidebar** - Side navigation
- **Navigation Menu** - Top navigation

### Forms & Inputs
- **Button** - All variants (primary, secondary, outline, ghost, link, destructive)
- **Input** - Text inputs
- **Textarea** - Multi-line text input
- **Label** - Form labels
- **Select** - Dropdown selections
- **Checkbox** - Binary choices
- **Radio Group** - Single choice from options
- **Switch** - Toggle controls
- **Slider** - Range inputs
- **Form** - Form wrapper with validation

### Data Display
- **Table** - Data tables
- **Badge** - Status indicators
- **Avatar** - User representations
- **Progress** - Progress indicators
- **Skeleton** - Loading states
- **Alert** - Notifications and messages
- **Chart** - Data visualizations

### Interactive
- **Dialog** - Modal dialogs
- **Alert Dialog** - Confirmation dialogs
- **Sheet** - Slide-out panels
- **Drawer** - Bottom slide panels
- **Popover** - Contextual content
- **Hover Card** - Hover-triggered content
- **Tooltip** - Contextual hints
- **Context Menu** - Right-click menus
- **Dropdown Menu** - Action menus
- **Command** - Command palette
- **Menubar** - Application menu

### Layout Tools
- **Tabs** - Tabbed interfaces
- **Accordion** - Collapsible content
- **Collapsible** - Show/hide content
- **Resizable** - Resizable panels
- **Aspect Ratio** - Responsive ratios
- **Scroll Area** - Custom scrollbars

### Controls
- **Toggle** - Toggle buttons
- **Toggle Group** - Toggle button groups
- **Calendar** - Date selection
- **Pagination** - Page navigation

### Notifications
- **Sonner** - Toast notifications (modern replacement for toast)

### Utilities
- **Carousel** - Image/content carousels

## 🎨 Design Token Integration

The boilerplate uses your Angular design tokens:

### Colors
- **Primary**: Space Cadet (#212741)
- **Secondary**: Vista Blue (#8BACE3)
- **Accent**: Tiffany Blue (#7DCACA)
- **Destructive**: Madder (#A31621)
- **Success**: Viridian (#06815E)
- **Warning**: Ochre (#CC6D00)
- **Info**: YLNMN (#3F4975)
- **Neutral**: Complete gray scale

### Typography
- **Font Family**: Source Sans Pro
- **Scales**: Complete typography scale from 10px to 96px
- **Weights**: 200, 300, 400, 600, 700, 900

### Spacing & Layout
- **Consistent spacing** system
- **5px border radius** for buttons (from design tokens)
- **Proper line heights** (130% for headings, 150% for body)

## 🛠️ Usage

### Development
```bash
npm run dev
```

### Building
```bash
npm run build
```

### Components Usage
```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
}
```

## 🎯 Perfect For

- **Rapid prototyping**
- **Design system implementation**
- **Angular-to-React migrations**
- **Component library development**
- **UI/UX experimentation**

## 🔧 Customization

All components automatically inherit your design tokens. To customize:

1. **Colors**: Update CSS variables in `src/app/globals.css`
2. **Typography**: Modify font imports in `src/app/layout.tsx`
3. **Spacing**: Adjust spacing in the `@theme inline` section

## 📱 Responsive

All components are fully responsive and work seamlessly across:
- Mobile devices
- Tablets  
- Desktop screens
- Large displays

## 🚀 Quick Deploy

### Deploy to Vercel (Recommended)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/shadcn-angular-tokens-boilerplate)

### Manual Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Design token CSS variables
│   ├── layout.tsx           # Root layout with Source Sans Pro
│   └── page.tsx            # Component showcase
├── components/ui/           # 40+ shadcn/ui components
├── hooks/                   # Custom React hooks
└── lib/                     # Utility functions
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **shadcn/ui** - Incredible component library
- **Tailwind CSS** - Utility-first CSS framework
- **Next.js** - React framework
- **Radix UI** - Unstyled, accessible components

---

**Ready to build amazing interfaces with consistent design tokens!** 🎨✨

**Star ⭐ this repo if it helped you build faster!**