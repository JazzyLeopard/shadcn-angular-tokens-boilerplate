# Component Reference

Complete list of all available shadcn/ui components in this boilerplate.

## 🧩 Available Components

### Core UI Components

| Component | Import Path | Description |
|-----------|-------------|-------------|
| **Accordion** | `@/components/ui/accordion` | Collapsible content sections |
| **Alert** | `@/components/ui/alert` | Status messages and notifications |
| **Alert Dialog** | `@/components/ui/alert-dialog` | Modal confirmation dialogs |
| **Aspect Ratio** | `@/components/ui/aspect-ratio` | Responsive aspect ratio container |
| **Avatar** | `@/components/ui/avatar` | User profile images with fallbacks |
| **Badge** | `@/components/ui/badge` | Status indicators and labels |
| **Breadcrumb** | `@/components/ui/breadcrumb` | Navigation hierarchy |
| **Button** | `@/components/ui/button` | Primary interaction elements |
| **Calendar** | `@/components/ui/calendar` | Date picker component |
| **Card** | `@/components/ui/card` | Content containers |
| **Carousel** | `@/components/ui/carousel` | Image/content sliders |
| **Chart** | `@/components/ui/chart` | Data visualization |
| **Checkbox** | `@/components/ui/checkbox` | Binary selection inputs |
| **Collapsible** | `@/components/ui/collapsible` | Show/hide content sections |
| **Command** | `@/components/ui/command` | Command palette interface |
| **Context Menu** | `@/components/ui/context-menu` | Right-click context menus |
| **Dialog** | `@/components/ui/dialog` | Modal dialog windows |
| **Drawer** | `@/components/ui/drawer` | Bottom slide-up panels |
| **Dropdown Menu** | `@/components/ui/dropdown-menu` | Action dropdown menus |
| **Form** | `@/components/ui/form` | Form wrapper with validation |
| **Hover Card** | `@/components/ui/hover-card` | Hover-triggered content |
| **Input** | `@/components/ui/input` | Text input fields |
| **Label** | `@/components/ui/label` | Form field labels |
| **Menubar** | `@/components/ui/menubar` | Application menu bar |
| **Navigation Menu** | `@/components/ui/navigation-menu` | Top navigation |
| **Pagination** | `@/components/ui/pagination` | Page navigation controls |
| **Popover** | `@/components/ui/popover` | Contextual popup content |
| **Progress** | `@/components/ui/progress` | Progress indicators |
| **Radio Group** | `@/components/ui/radio-group` | Single-choice selections |
| **Resizable** | `@/components/ui/resizable` | Resizable panel layouts |
| **Scroll Area** | `@/components/ui/scroll-area` | Custom scrollable areas |
| **Select** | `@/components/ui/select` | Dropdown selection inputs |
| **Separator** | `@/components/ui/separator` | Visual content dividers |
| **Sheet** | `@/components/ui/sheet` | Side slide-out panels |
| **Sidebar** | `@/components/ui/sidebar` | Application sidebar |
| **Skeleton** | `@/components/ui/skeleton` | Loading state placeholders |
| **Slider** | `@/components/ui/slider` | Range input controls |
| **Sonner** | `@/components/ui/sonner` | Toast notifications |
| **Switch** | `@/components/ui/switch` | Toggle switch controls |
| **Table** | `@/components/ui/table` | Data table components |
| **Tabs** | `@/components/ui/tabs` | Tabbed interface |
| **Textarea** | `@/components/ui/textarea` | Multi-line text inputs |
| **Toggle** | `@/components/ui/toggle` | Toggle buttons |
| **Toggle Group** | `@/components/ui/toggle-group` | Toggle button groups |
| **Tooltip** | `@/components/ui/tooltip` | Contextual hints |

## 🎨 Component Variants

### Button Variants
- `default` - Primary button (Space Cadet)
- `secondary` - Secondary button (Vista Blue)
- `outline` - Outlined button
- `ghost` - Minimal button
- `link` - Link-styled button
- `destructive` - Danger button (Madder)

### Badge Variants
- `default` - Primary badge
- `secondary` - Secondary badge
- `outline` - Outlined badge
- `destructive` - Error badge

### Alert Variants
- `default` - Info alert
- `destructive` - Error alert

## 🚀 Usage Examples

### Basic Components
```tsx
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

<Button variant="default">Primary Button</Button>
<Badge variant="secondary">Status</Badge>
```

### Form Components
```tsx
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

<div className="space-y-2">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="Enter email" />
</div>

<Select>
  <SelectTrigger>
    <SelectValue placeholder="Choose option" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option1">Option 1</SelectItem>
    <SelectItem value="option2">Option 2</SelectItem>
  </SelectContent>
</Select>
```

### Layout Components
```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <Tabs defaultValue="tab1">
      <TabsList>
        <TabsTrigger value="tab1">Tab 1</TabsTrigger>
        <TabsTrigger value="tab2">Tab 2</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">Content 1</TabsContent>
      <TabsContent value="tab2">Content 2</TabsContent>
    </Tabs>
  </CardContent>
</Card>
```

### Data Display
```tsx
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>User</TableHead>
      <TableHead>Status</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-2">
          <Avatar>
            <AvatarImage src="/user.jpg" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          John Doe
        </div>
      </TableCell>
      <TableCell>
        <Badge variant="secondary">Active</Badge>
      </TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## 🎯 Design Token Colors

All components automatically use these design token colors:

- **Primary**: Space Cadet (#212741)
- **Secondary**: Vista Blue (#8BACE3)  
- **Accent**: Tiffany Blue (#7DCACA)
- **Destructive**: Madder (#A31621)
- **Muted**: Neutral grays
- **Border**: Neutral 200
- **Background**: White
- **Foreground**: Dark gray

## 📱 Responsive Behavior

All components are responsive by default and include:
- Mobile-first design
- Flexible layouts
- Touch-friendly interactions
- Screen reader support
- Keyboard navigation

## 🔧 Customization

Components can be customized by:
1. **CSS Variables**: Modify colors in `globals.css`
2. **Tailwind Classes**: Add custom styling
3. **Component Props**: Use built-in variant props
4. **Custom Variants**: Extend components with new variants

---

**Everything you need for rapid prototyping with consistent design!** ⚡
