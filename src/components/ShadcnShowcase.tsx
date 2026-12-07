import { useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  Info,
  KeyRound,
  Layers,
  LayoutDashboard,
  MoreHorizontal,
  PanelRightOpen,
  Printer,
  QrCode,
  Settings2,
  SquareStack,
  Terminal,
  Trash2,
  Users,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';

import { getColorThemePreset, type ColorThemeId } from '../data/showcaseData';

interface ShadcnShowcaseProps {
  colorTheme: ColorThemeId;
  onNotify: (title: string, detail: string, tone?: 'success' | 'info' | 'warning' | 'error') => void;
}

const REGISTRY_COMPONENTS = [
  {
    name: 'Button',
    file: '@/components/ui/button',
    styling: 'studio-btn-primary · studio-btn-secondary · brand-600 ring',
    cmd: 'npx shadcn add button',
  },
  {
    name: 'Card',
    file: '@/components/ui/card',
    styling: 'studio-card · gradient header/footer · hairline border',
    cmd: 'npx shadcn add card',
  },
  {
    name: 'Tabs',
    file: '@/components/ui/tabs',
    styling: 'studio-track · studio-thumb · brand-600 underline',
    cmd: 'npx shadcn add tabs',
  },
  {
    name: 'Input / Select / Textarea',
    file: '@/components/ui/input',
    styling: '36px height · slate-300 border · 2px brand-600 ring',
    cmd: 'npx shadcn add input select textarea',
  },
  {
    name: 'Dialog / Sheet / Menu',
    file: '@/components/ui/dialog',
    styling: 'studio-card popup · slate-950/45 backdrop blur',
    cmd: 'npx shadcn add dialog sheet dropdown-menu',
  },
  {
    name: 'Table / Alert / Accordion',
    file: '@/components/ui/table',
    styling: '44px row density · tabular-nums · 1px semantic alerts',
    cmd: 'npx shadcn add table alert accordion',
  },
  {
    name: 'Sidebar / Tooltip / Separator',
    file: '@/components/ui/sidebar',
    styling: 'studio gradient rail · brand-50 active item · icon tooltips',
    cmd: 'npx shadcn add sidebar',
  },
];

const SIDEBAR_ROUTES = [
  {
    id: 'overview',
    label: 'Overview',
    section: 'Workspace',
    badge: '12',
    icon: LayoutDashboard,
    subtitle: 'Live thermal print throughput, queue latency, and batch manifests across 3 hubs.',
    metricLabel: 'Dispatched Today',
    metricValue: '1,482',
  },
  {
    id: 'studio',
    label: 'Label Studio',
    section: 'Workspace',
    badge: '4',
    icon: QrCode,
    subtitle: 'Active Code 128, GS1 Data Matrix, and 4×6 shipping template presets.',
    metricLabel: 'Active Presets',
    metricValue: '18',
    subItems: [
      { id: 'studio-code128', label: 'Code 128 (1D)' },
      { id: 'studio-qr', label: 'QR Matrix (2D)' },
      { id: 'studio-thermal', label: 'Thermal 4×6' },
    ],
  },
  {
    id: 'queues',
    label: 'Print Queues',
    section: 'Workspace',
    badge: '3',
    icon: Printer,
    subtitle: 'Zebra ZT411 and Brother QL-820NWB spooler channels ready for batch flush.',
    metricLabel: 'Queued Jobs',
    metricValue: '3',
  },
  {
    id: 'team',
    label: 'Team & Roles',
    section: 'Operations',
    icon: Users,
    subtitle: 'Warehouse operator permissions, SSO directory groups, and approval chains.',
    metricLabel: 'Operators',
    metricValue: '24',
  },
  {
    id: 'api',
    label: 'API Keys & Webhooks',
    section: 'Operations',
    icon: KeyRound,
    subtitle: 'Scoped server-side signing tokens and real-time label render callbacks.',
    metricLabel: 'Active Keys',
    metricValue: '5',
  },
  {
    id: 'settings',
    label: 'Preferences',
    section: 'Operations',
    icon: Settings2,
    subtitle: 'Default quiet-zone padding, 300 DPI fallback, and SVG rasterization options.',
    metricLabel: 'Default DPI',
    metricValue: '300',
  },
] as const;

export function ShadcnShowcase({ colorTheme, onNotify }: ShadcnShowcaseProps) {
  const activePreset = getColorThemePreset(colorTheme);
  const primaryHex = activePreset.scale[600].toLowerCase();
  const [skuInput, setSkuInput] = useState('INS-SHADCN-300DPI');
  const [notes, setNotes] = useState('Restyled Base UI + shadcn primitives sharing the LabelPress CSS variables.');
  const [symbology, setSymbology] = useState<string>('code128');
  const [autoPrint, setAutoPrint] = useState(true);
  const [strictQuietZone, setStrictQuietZone] = useState(true);
  const [dpiSlider, setDpiSlider] = useState<number[]>([300]);
  const [dialogBatchName, setDialogBatchName] = useState('SHADCN-MUC-09');
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [sidebarRoute, setSidebarRoute] = useState<string>('studio');
  const [sidebarSubRoute, setSidebarSubRoute] = useState<string>('studio-code128');
  const [sidebarVariant, setSidebarVariant] = useState<'sidebar' | 'floating'>('sidebar');
  const [sidebarQuery, setSidebarQuery] = useState('');

  const activeRouteData =
    SIDEBAR_ROUTES.find((r) => r.id === sidebarRoute) ?? SIDEBAR_ROUTES[0];
  const filteredRoutes = SIDEBAR_ROUTES.filter((r) =>
    r.label.toLowerCase().includes(sidebarQuery.trim().toLowerCase())
  );

  const handleCopyCommand = (cmd: string) => {
    navigator.clipboard?.writeText(cmd).catch(() => {});
    setCopiedCmd(cmd);
    onNotify('CLI command copied', cmd, 'info');
    setTimeout(() => setCopiedCmd(null), 1600);
  };

  return (
    <section aria-label="Restyled shadcn/ui Component Library" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-neutral-100">
            Restyled shadcn/ui Component Suite
          </h2>
          <p className="text-sm text-slate-600 dark:text-neutral-400">
            Real <code className="font-mono text-xs text-slate-800 dark:text-neutral-200">@/components/ui/*</code> primitives wired to LabelPress CSS variables and studio surface classes.
          </p>
        </div>
        <span className="text-xs text-slate-500 dark:text-neutral-400 font-mono tabular-nums">
          19 Restyled Primitives · Base UI + Tailwind v4
        </span>
      </div>

      {/* 1. Buttons, DropdownMenu, Dialog & Sheet */}
      <Card id="shadcn-overlays" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>01. shadcn Button, DropdownMenu, Dialog & Sheet</CardTitle>
          <CardDescription>
            Every variant inherits beveled studio shadows, slate hairlines, and 2px #C8340D focus rings
          </CardDescription>
          <CardAction>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleCopyCommand('npx shadcn@latest add button dialog sheet dropdown-menu')}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Copy Add CLI</span>
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={() => onNotify('shadcn Button', 'Triggered default primary variant.', 'success')}>
              <Download className="w-4 h-4" />
              <span>Primary Default</span>
            </Button>

            <Button
              variant="outline"
              onClick={() => onNotify('shadcn Button', 'Triggered outline secondary variant.', 'info')}
            >
              <Copy className="w-4 h-4" />
              <span>Outline Bevel</span>
            </Button>

            <Button
              variant="secondary"
              onClick={() => onNotify('shadcn Button', 'Triggered dark slate secondary variant.', 'info')}
            >
              <Printer className="w-4 h-4" />
              <span>Slate Dark</span>
            </Button>

            <Button
              variant="destructive"
              onClick={() => onNotify('shadcn Button', 'Triggered destructive variant.', 'warning')}
            >
              <Trash2 className="w-4 h-4" />
              <span>Destructive</span>
            </Button>

            <Button
              variant="ghost"
              onClick={() => onNotify('shadcn Button', 'Triggered ghost variant.', 'info')}
            >
              <span>Ghost</span>
            </Button>

            <Button
              variant="link"
              onClick={() => onNotify('shadcn Button', 'Triggered link variant.', 'info')}
            >
              <span>Inline Link</span>
            </Button>

            <Button
              variant="outline"
              size="icon"
              aria-label="More options"
              onClick={() => onNotify('Icon Button', 'Clicked 36px icon button.', 'info')}
            >
              <MoreHorizontal className="w-4 h-4" />
            </Button>
          </div>

          {/* Interactive shadcn Overlays + Dropdown Menu */}
          <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="outline">
                    <Layers className="w-4 h-4" />
                    <span>DropdownMenu</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500" />
                  </Button>
                }
              />
              <DropdownMenuContent align="start">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>Export Formats</DropdownMenuLabel>
                  <DropdownMenuItem
                    onClick={() => onNotify('DropdownMenu', 'Selected Thermal 4×6 PDF.', 'success')}
                  >
                    <Download />
                    <span>Thermal 4×6 PDF</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => onNotify('DropdownMenu', 'Selected SVG Vector Bundle.', 'info')}
                  >
                    <Copy />
                    <span>SVG Vector Bundle</span>
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => onNotify('DropdownMenu', 'Cleared local template cache.', 'warning')}
                >
                  <Trash2 />
                  <span>Reset Template</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Dialog>
              <DialogTrigger
                render={
                  <Button variant="outline">
                    <SquareStack className="w-4 h-4" />
                    <span>Open shadcn Dialog</span>
                  </Button>
                }
              />
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create Reusable Preset</DialogTitle>
                  <DialogDescription>
                    Rendered via Base UI Dialog with LabelPress gradient header and footer strips.
                  </DialogDescription>
                </DialogHeader>
                <div className="p-5 space-y-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="shadcn-dialog-batch">Preset Name</Label>
                    <Input
                      id="shadcn-dialog-batch"
                      value={dialogBatchName}
                      onChange={(e) => setDialogBatchName(e.target.value)}
                      className="font-mono"
                    />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose render={<Button variant="outline">Cancel</Button>} />
                  <DialogClose
                    render={
                      <Button
                        onClick={() =>
                          onNotify('Dialog Saved', `Saved preset "${dialogBatchName}".`, 'success')
                        }
                      >
                        Save Preset
                      </Button>
                    }
                  />
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <Sheet>
              <SheetTrigger
                render={
                  <Button variant="outline">
                    <PanelRightOpen className="w-4 h-4" />
                    <span>Open shadcn Sheet</span>
                  </Button>
                }
              />
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Registry Distribution Spec</SheetTitle>
                  <SheetDescription>
                    Share this restyled shadcn configuration across all IntoShip apps.
                  </SheetDescription>
                </SheetHeader>
                <div className="p-5 space-y-4 flex-1 overflow-y-auto text-xs text-slate-600 dark:text-neutral-400">
                  <Alert variant="default">
                    <Info />
                    <AlertTitle>Theme Token Inheritance</AlertTitle>
                    <AlertDescription>
                      Because <code className="font-mono">src/index.css</code> sets <code className="font-mono">--primary: {primaryHex}</code> and <code className="font-mono">--ring: {primaryHex}</code>, every added shadcn primitive adapts automatically.
                    </AlertDescription>
                  </Alert>
                  <div className="space-y-1.5">
                    <Label>Registry Endpoint Pattern</Label>
                    <pre className="p-3 rounded-xl bg-slate-950 dark:bg-neutral-950 border border-transparent dark:border-white/10 text-slate-100 font-mono text-[11px] overflow-x-auto">
{`npx shadcn add \\
  https://ui.intoship.cloud/r/button.json \\
  https://ui.intoship.cloud/r/card.json`}
                    </pre>
                  </div>
                </div>
                <SheetFooter>
                  <SheetClose render={<Button variant="outline">Close</Button>} />
                  <SheetClose
                    render={
                      <Button
                        onClick={() =>
                          onNotify('Sheet Action', 'Copied registry configuration.', 'success')
                        }
                      >
                        Done
                      </Button>
                    }
                  />
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </CardContent>

        <CardFooter className="justify-between text-xs text-slate-500 dark:text-neutral-400">
          <span>Source: <code className="font-mono text-slate-700 dark:text-neutral-300">@/components/ui/button</code></span>
          <span className="font-mono tabular-nums">Base UI + CVA</span>
        </CardFooter>
      </Card>

      {/* 2. Form Inputs, Select, Switch, Checkbox, Slider */}
      <div id="shadcn-forms" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <Card>
          <CardHeader>
            <CardTitle>02. shadcn Input, Select & Textarea</CardTitle>
            <CardDescription>36px control height, crisp #CBD5E1 borders, #C8340D focus ring</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="shadcn-sku">SKU Payload</Label>
                <Input
                  id="shadcn-sku"
                  value={skuInput}
                  onChange={(e) => setSkuInput(e.target.value)}
                  className="font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <Label>Symbology Select</Label>
                <Select value={symbology} onValueChange={(v) => v && setSymbology(v)}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Choose symbology" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="code128">Code 128 (1D Linear)</SelectItem>
                    <SelectItem value="qrcode">QR Code (2D Matrix)</SelectItem>
                    <SelectItem value="datamatrix">Data Matrix (GS1)</SelectItem>
                    <SelectItem value="ean13">EAN-13 Retail</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="shadcn-notes">Manifest Notes</Label>
              <Textarea
                id="shadcn-notes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>03. shadcn Switch, Checkbox & Slider</CardTitle>
            <CardDescription>Vermilion brand-600 active fills with accessible focus rings</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 flex-1">
            <div className="flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <Label htmlFor="shadcn-switch-print">Auto-dispatch to thermal spooler</Label>
                <p className="text-xs text-slate-500 dark:text-neutral-400">Uses restyled <code className="font-mono">Switch</code> primitive</p>
              </div>
              <Switch
                id="shadcn-switch-print"
                checked={autoPrint}
                onCheckedChange={setAutoPrint}
              />
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex items-center gap-3">
              <Checkbox
                id="shadcn-check-quiet"
                checked={strictQuietZone}
                onCheckedChange={(checked) => setStrictQuietZone(Boolean(checked))}
              />
              <Label htmlFor="shadcn-check-quiet" className="cursor-pointer">
                Enforce 10× module quiet zone validation on export
              </Label>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <Label>Thermal Output Density (Slider)</Label>
                <span className="font-mono text-xs font-semibold text-brand-700 dark:text-brand-400 tabular-nums">
                  {dpiSlider[0]} DPI
                </span>
              </div>
              <Slider
                value={dpiSlider}
                onValueChange={(val) => setDpiSlider(Array.isArray(val) ? val : [val])}
                min={150}
                max={600}
                step={50}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 3. Tabs, Accordion & Semantic Alerts */}
      <div id="shadcn-tabs-alerts" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>04. shadcn Tabs & Accordion</CardTitle>
            <CardDescription>Segmented track vs underline tabs and studio inspector panels</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-neutral-300">Segmented Track Tabs</div>
              <Tabs defaultValue="segmented">
                <TabsList variant="default">
                  <TabsTrigger value="segmented">Studio Track</TabsTrigger>
                  <TabsTrigger value="tokens">CSS Variables</TabsTrigger>
                  <TabsTrigger value="registry">Registry JSON</TabsTrigger>
                </TabsList>
                <TabsContent value="segmented" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400">
                  <code className="font-mono text-slate-800 dark:text-neutral-200">&lt;TabsList variant=&quot;default&quot;&gt;</code> applies <code className="font-mono">.studio-track</code> and elevates the active tab with <code className="font-mono">.studio-thumb</code>.
                </TabsContent>
                <TabsContent value="tokens" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400 font-mono">
                  --primary: {primaryHex}; --ring: {primaryHex}; --border: #e2e8f0;
                </TabsContent>
                <TabsContent value="registry" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400">
                  Share restyled <code className="font-mono">@/components/ui/tabs</code> across every app via <code className="font-mono">npx shadcn add</code>.
                </TabsContent>
              </Tabs>
            </div>

            <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-2">
              <div className="text-xs font-semibold text-slate-700 dark:text-neutral-300">Brand Underline Tabs</div>
              <Tabs defaultValue="overview">
                <TabsList variant="line">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="symbology">Symbology</TabsTrigger>
                  <TabsTrigger value="export">Export</TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400">
                  Underline tabs render a crisp 2px <code className="font-mono">bg-brand-600</code> indicator bar beneath the active tab.
                </TabsContent>
                <TabsContent value="symbology" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400">
                  Code 128, QR Code, Data Matrix, and PDF417 configuration context.
                </TabsContent>
                <TabsContent value="export" className="pt-2.5 text-xs text-slate-600 dark:text-neutral-400">
                  Batch ZIP, thermal PDF, and multi-up sheet export actions.
                </TabsContent>
              </Tabs>
            </div>

            <div className="border border-slate-200/80 dark:border-white/10 rounded-xl overflow-hidden">
              <Accordion defaultValue={['item-1']}>
                <AccordionItem value="item-1">
                  <AccordionTrigger>01. How shadcn components inherit our UI pattern</AccordionTrigger>
                  <AccordionContent>
                    Every file under <code className="font-mono">components/ui/</code> owns its Tailwind classes directly, so restyling variants updates every consumer across your app.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger>02. Multi-app distribution via Registry JSON</AccordionTrigger>
                  <AccordionContent>
                    Host a <code className="font-mono">registry.json</code> index alongside your CSS variables so any project pulls identical components with <code className="font-mono">npx shadcn add</code>.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>05. shadcn Semantic Alert Variants</CardTitle>
            <CardDescription>All-around 1px hairline borders with explicit icons and text</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Alert variant="default">
              <Info />
              <AlertTitle>Neutral System Notice</AlertTitle>
              <AlertDescription>
                Default shadcn Alert styled with cool slate surface and 1px hairline border.
              </AlertDescription>
            </Alert>

            <Alert variant="success">
              <CheckCircle2 />
              <AlertTitle>Verification Complete</AlertTitle>
              <AlertDescription>
                Custom <code className="font-mono">variant=&quot;success&quot;</code> added cleanly to <code className="font-mono">alertVariants</code>.
              </AlertDescription>
            </Alert>

            <Alert variant="warning">
              <AlertTriangle />
              <AlertTitle>Pending Calibration</AlertTitle>
              <AlertDescription>
                Custom <code className="font-mono">variant=&quot;warning&quot;</code> pairs amber text with high-contrast icon affordance.
              </AlertDescription>
            </Alert>

            <Alert variant="destructive">
              <XCircle />
              <AlertTitle>Scan Exception</AlertTitle>
              <AlertDescription>
                Destructive alert maintains WCAG AA contrast without thick left border bars.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

      {/* 4. shadcn Table: Registry Inventory */}
      <Card id="shadcn-table" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>06. shadcn Data Table — Restyled Component Registry</CardTitle>
          <CardDescription>
            Standard <code className="font-mono">Table</code> primitive styled for 44px enterprise row density and tabular figures
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-5">Component</TableHead>
                <TableHead>Module Path</TableHead>
                <TableHead className="hidden md:table-cell">Applied UI Pattern</TableHead>
                <TableHead className="pr-5 text-right">Install / Copy</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REGISTRY_COMPONENTS.map((item) => (
                <TableRow key={item.name}>
                  <TableCell className="pl-5 font-semibold text-slate-900 dark:text-neutral-100">{item.name}</TableCell>
                  <TableCell className="font-mono text-slate-600 dark:text-neutral-400">{item.file}</TableCell>
                  <TableCell className="hidden md:table-cell text-slate-600 dark:text-neutral-400">{item.styling}</TableCell>
                  <TableCell className="pr-5 text-right">
                    <Button
                      variant="outline"
                      size="xs"
                      onClick={() => handleCopyCommand(item.cmd)}
                    >
                      {copiedCmd === item.cmd ? (
                        <Check className="w-3 h-3 text-emerald-700 dark:text-emerald-400" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedCmd === item.cmd ? 'Copied' : 'Copy CLI'}</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* 5. shadcn Sidebar: Collapsible Enterprise Navigation Shell */}
      <Card id="shadcn-sidebar" className="scroll-mt-20">
        <CardHeader>
          <CardTitle>07. shadcn Sidebar — Collapsible Workspace Shell</CardTitle>
          <CardDescription>
            Official Base UI <code className="font-mono">Sidebar</code> restyled with studio gradients, <code className="font-mono">brand-50</code> active states, and collapsed icon tooltips
          </CardDescription>
          <CardAction>
            <div className="flex items-center gap-2">
              <div className="studio-track inline-flex items-center rounded-lg p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSidebarVariant('sidebar')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all cursor-pointer whitespace-nowrap ${
                    sidebarVariant === 'sidebar'
                      ? 'studio-thumb text-slate-900 dark:text-neutral-100 font-semibold'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  Docked
                </button>
                <button
                  type="button"
                  onClick={() => setSidebarVariant('floating')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-all cursor-pointer whitespace-nowrap ${
                    sidebarVariant === 'floating'
                      ? 'studio-thumb text-slate-900 dark:text-neutral-100 font-semibold'
                      : 'text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-neutral-100'
                  }`}
                >
                  Floating
                </button>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyCommand('npx shadcn@latest add sidebar')}
              >
                <Terminal className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Copy Add CLI</span>
              </Button>
            </div>
          </CardAction>
        </CardHeader>

        <CardContent>
          <SidebarProvider className="min-h-0 h-[440px] w-full rounded-xl border border-slate-200/90 dark:border-white/10 overflow-hidden bg-slate-50/70 dark:bg-background">
            <Sidebar contained variant={sidebarVariant} collapsible="icon">
              <SidebarHeader>
                <div className="flex items-center gap-2.5 px-1">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white font-display font-bold text-xs shadow-xs">
                    LP
                  </div>
                  <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                    <div className="font-display text-xs font-bold text-slate-900 dark:text-neutral-100 truncate">
                      LabelPress
                    </div>
                    <div className="font-mono text-[10px] text-slate-500 dark:text-neutral-400 truncate">
                      v2.4 · EU-CENTRAL
                    </div>
                  </div>
                </div>
                <SidebarInput
                  placeholder="Filter routes..."
                  value={sidebarQuery}
                  onChange={(e) => setSidebarQuery(e.target.value)}
                  className="group-data-[collapsible=icon]:hidden"
                  aria-label="Filter sidebar navigation"
                />
              </SidebarHeader>

              <SidebarContent>
                {(['Workspace', 'Operations'] as const).map((sectionName, sectionIdx) => {
                  const items = filteredRoutes.filter((r) => r.section === sectionName);
                  if (items.length === 0) return null;
                  return (
                    <div key={sectionName}>
                      {sectionIdx > 0 && <SidebarSeparator className="my-1" />}
                      <SidebarGroup>
                        <SidebarGroupLabel>{sectionName}</SidebarGroupLabel>
                        <SidebarGroupContent>
                          <SidebarMenu>
                            {items.map((item) => {
                              const Icon = item.icon;
                              const isActive = sidebarRoute === item.id;
                              return (
                                <SidebarMenuItem key={item.id}>
                                  <SidebarMenuButton
                                    isActive={isActive}
                                    tooltip={item.label}
                                    onClick={() => setSidebarRoute(item.id)}
                                  >
                                    <Icon />
                                    <span>{item.label}</span>
                                  </SidebarMenuButton>
                                  {'badge' in item && item.badge && (
                                    <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                                  )}
                                  {'subItems' in item && item.subItems && (
                                    <SidebarMenuSub>
                                      {item.subItems.map((sub) => (
                                        <SidebarMenuSubItem key={sub.id}>
                                          <SidebarMenuSubButton
                                            render={<button type="button" className="w-full text-left" />}
                                            isActive={
                                              isActive && sidebarSubRoute === sub.id
                                            }
                                            onClick={() => {
                                              setSidebarRoute(item.id);
                                              setSidebarSubRoute(sub.id);
                                            }}
                                          >
                                            <span>{sub.label}</span>
                                          </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                      ))}
                                    </SidebarMenuSub>
                                  )}
                                </SidebarMenuItem>
                              );
                            })}
                          </SidebarMenu>
                        </SidebarGroupContent>
                      </SidebarGroup>
                    </div>
                  );
                })}
              </SidebarContent>

              <SidebarFooter>
                <div className="flex items-center gap-2.5 px-1">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-display font-semibold text-xs">
                    AR
                  </div>
                  <div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                    <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100 truncate">
                      Alex Rivera
                    </div>
                    <div className="font-mono text-[10px] text-slate-500 dark:text-neutral-400 truncate">
                      ops@intoship.cloud
                    </div>
                  </div>
                </div>
              </SidebarFooter>

              <SidebarRail />
            </Sidebar>

            <SidebarInset className="min-w-0 bg-white dark:bg-card">
              <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-slate-200/80 dark:border-white/10 bg-gradient-to-b from-white to-slate-50/70 dark:from-white/[0.04] dark:to-transparent px-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <SidebarTrigger />
                  <span className="text-slate-300 dark:text-neutral-600 select-none">/</span>
                  <span className="text-xs font-medium text-slate-500 dark:text-neutral-400 truncate hidden sm:inline">
                    {activeRouteData.section}
                  </span>
                  <span className="text-slate-300 dark:text-neutral-600 select-none hidden sm:inline">/</span>
                  <span className="font-display text-sm font-semibold text-slate-900 dark:text-neutral-100 truncate">
                    {activeRouteData.label}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="hidden md:inline font-mono text-[11px] text-slate-400 dark:text-neutral-500">
                    ⌘B to collapse
                  </span>
                  <Button
                    size="xs"
                    variant="outline"
                    onClick={() =>
                      onNotify(
                        'Sidebar Workspace',
                        `Dispatched action in "${activeRouteData.label}".`,
                        'success'
                      )
                    }
                  >
                    Run Action
                  </Button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <div className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-50/60 dark:bg-white/[0.03] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-display text-sm font-bold text-slate-900 dark:text-neutral-100">
                      {activeRouteData.label}
                      {activeRouteData.id === 'studio' && (
                        <span className="ml-2 font-mono text-xs font-medium text-brand-700 dark:text-brand-400">
                          ·{' '}
                          {SIDEBAR_ROUTES[1].subItems?.find((s) => s.id === sidebarSubRoute)
                            ?.label ?? 'Code 128 (1D)'}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-400">{activeRouteData.subtitle}</p>
                  </div>
                  <div className="shrink-0 sm:text-right">
                    <div className="text-[11px] font-medium text-slate-500 dark:text-neutral-400">
                      {activeRouteData.metricLabel}
                    </div>
                    <div className="font-display text-xl font-bold text-slate-900 dark:text-neutral-100 tabular-nums">
                      {activeRouteData.metricValue}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100">
                      Icon-Rail Collapse + Tooltips
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                      Click the trigger button in the header or press <code className="font-mono text-slate-800 dark:text-neutral-200">⌘B</code> / <code className="font-mono text-slate-800 dark:text-neutral-200">Ctrl+B</code> to collapse into a 48px icon rail with high-contrast tooltips on hover.
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/80 dark:border-white/10 p-4 space-y-1.5">
                    <div className="text-xs font-semibold text-slate-900 dark:text-neutral-100">
                      Contained or Full-Viewport
                    </div>
                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                      Pass <code className="font-mono text-slate-800 dark:text-neutral-200">contained</code> for inline previews or omit it in your app shell to mount a fixed full-height enterprise sidebar with mobile Sheet support.
                    </p>
                  </div>
                </div>
              </div>
            </SidebarInset>
          </SidebarProvider>
        </CardContent>

        <CardFooter className="justify-between text-xs text-slate-500 dark:text-neutral-400">
          <span>
            Source: <code className="font-mono text-slate-700 dark:text-neutral-300">@/components/ui/sidebar</code>
          </span>
          <span className="font-mono tabular-nums">
            {sidebarVariant === 'floating' ? 'variant="floating"' : 'variant="sidebar"'} · collapsible=&quot;icon&quot;
          </span>
        </CardFooter>
      </Card>
    </section>
  );
}
