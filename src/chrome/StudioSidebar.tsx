import { lazy, Suspense, useEffect, useState, type ReactNode } from 'react';
import { Layers3, LoaderCircle, PanelRightClose, PanelRightOpen, Shapes, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useUi } from '@/store/ui';
import { cn } from '@/lib/cn';
import { InTabs } from '@/chrome/panelFrame';
import { PANEL_WIDTH, PanelResizer, RIGHT_MAX } from '@/ui/PanelResizer';
import { Tooltip } from '@/ui/Tooltip';
import { LeftPanel } from '@/panels/LeftPanel';
import { PropertiesPanel } from '@/panels/PropertiesPanel';
import { LayersPanel } from '@/panels/LayersPanel';
import { t, useT } from '@/i18n';

const AiTab = lazy(() => import('@/chrome/AiHost').then((m) => ({ default: m.AiTab })));

export type StudioTab = 'shapes' | 'format' | 'layers' | 'ai';

const TABS: Array<{ id: StudioTab; icon: ReactNode; shortcut?: string }> = [
  { id: 'shapes', icon: <Shapes />, shortcut: 'Mod+Shift+K' },
  { id: 'format', icon: <SlidersHorizontal />, shortcut: 'Mod+Shift+P' },
  { id: 'layers', icon: <Layers3 />, shortcut: 'Mod+Shift+L' },
  { id: 'ai', icon: <Sparkles />, shortcut: 'Mod+I' },
];

function tabTitle(id: StudioTab): string {
  if (id === 'shapes') return t('chrome.dock.panel.shapes');
  if (id === 'format') return t('chrome.rightTabs.design');
  if (id === 'layers') return t('common.layers');
  return t('chrome.rightTabs.ai');
}

/**
 * Right-Hand Studio: a collapsible, resizable drawer paired with a vertical
 * 48px tab rail on the far-right edge (Shapes, Design, Layers, AI).
 */
export function StudioSidebar() {
  useT();
  const [activeTab, setActiveTab] = useState<StudioTab>('shapes');
  const [open, setOpen] = useState(true);
  const width = useUi((s) => s.rightWidth);
  const [aiMounted, setAiMounted] = useState(false);

  // Sync when external shortcuts (Mod+I, Mod+Shift+L, View → ...) change panel state.
  useEffect(() => {
    return useUi.subscribe((state, prev) => {
      if (state.aiOpen && !prev.aiOpen) {
        setActiveTab('ai');
        setOpen(true);
      } else if (state.rightPanel !== prev.rightPanel && !state.aiOpen) {
        setActiveTab(state.rightPanel);
        setOpen(true);
      }
    });
  }, []);

  if (activeTab === 'ai' && open && !aiMounted) setAiMounted(true);

  const selectTab = (id: StudioTab) => {
    if (open && activeTab === id) {
      setOpen(false);
    } else {
      setActiveTab(id);
      setOpen(true);
      if (id === 'ai') useUi.getState().set({ aiOpen: true });
      else useUi.getState().set({ aiOpen: false, rightPanel: id });
    }
  };

  return (
    <div data-od-panel="right" className="relative z-10 flex h-full shrink-0 bg-panel">
      {/* Collapsible, resizable drawer */}
      {open && (
        <aside
          style={{ width: Math.max(width, 268) }}
          className="relative flex h-full shrink-0 flex-col border-l border-line bg-panel"
        >
          <div className="flex h-10 shrink-0 items-center justify-between border-b border-line px-3.5">
            <span className="text-[12.5px] font-semibold tracking-[-0.01em] text-fg">{tabTitle(activeTab)}</span>
            <Tooltip label={t('common.close')} side="left">
              <button
                type="button"
                aria-label={t('common.close')}
                onClick={() => setOpen(false)}
                className="flex size-7 items-center justify-center rounded-md text-subtle transition-colors hover:bg-hover hover:text-fg"
              >
                <PanelRightClose className="size-4" />
              </button>
            </Tooltip>
          </div>

          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden [&>aside]:h-full">
            <InTabs.Provider value>
              {activeTab === 'shapes' && <LeftPanel />}
              {activeTab === 'format' && <PropertiesPanel />}
              {activeTab === 'layers' && <LayersPanel />}
            </InTabs.Provider>
            {aiMounted && (
              <div className={cn('min-h-0 flex-1 flex-col overflow-hidden', activeTab === 'ai' ? 'flex' : 'hidden')}>
                <Suspense
                  fallback={
                    <div className="flex flex-1 items-center justify-center text-accent">
                      <LoaderCircle className="size-5 animate-spin" />
                    </div>
                  }
                >
                  <AiTab />
                </Suspense>
              </div>
            )}
          </div>

          <PanelResizer
            edge="left"
            width={Math.max(width, 268)}
            min={248}
            max={activeTab === 'ai' ? RIGHT_MAX : PANEL_WIDTH.max}
            defaultWidth={280}
            label={t('chrome.dock.resizeRight')}
            onChange={(w) => useUi.getState().set({ rightWidth: w })}
          />
        </aside>
      )}

      {/* Far-Right Vertical Tab Rail */}
      <nav
        role="tablist"
        aria-orientation="vertical"
        aria-label={t('chrome.rightTabs.aria')}
        className="flex w-12 shrink-0 flex-col items-center gap-1.5 border-l border-line bg-panel py-2.5"
      >
        {TABS.map((item) => {
          const active = open && activeTab === item.id;
          const label = tabTitle(item.id);
          return (
            <Tooltip key={item.id} label={label} shortcut={item.shortcut} side="left">
              <button
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={label}
                onClick={() => selectTab(item.id)}
                className={cn(
                  'relative flex size-9 items-center justify-center rounded-md transition-colors [&_svg]:size-[18px]',
                  active ? 'bg-accent-soft text-accent' : 'text-muted hover:bg-hover hover:text-fg',
                )}
              >
                {active && <span className="absolute -right-1.5 h-5 w-[3px] rounded-l bg-accent" />}
                {item.icon}
              </button>
            </Tooltip>
          );
        })}

        <div className="mt-auto flex flex-col items-center gap-1 pt-2">
          <div className="mb-1 h-px w-6 bg-line" />
          <Tooltip label={open ? t('common.close') : tabTitle(activeTab)} side="left">
            <button
              type="button"
              aria-label={open ? t('common.close') : tabTitle(activeTab)}
              onClick={() => setOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg [&_svg]:size-[18px]"
            >
              {open ? <PanelRightClose /> : <PanelRightOpen />}
            </button>
          </Tooltip>
        </div>
      </nav>
    </div>
  );
}
