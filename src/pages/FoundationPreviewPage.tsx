import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CheckCircle2, Database, Layers, Lock, RefreshCw, Shield } from 'lucide-react';
import { fetchSystemHealth } from '../services/api';
import {
  Badge,
  Button,
  Card,
  ConfirmDialog,
  DataTable,
  Input,
  Modal,
  Select,
  Skeleton,
  Tabs,
  Textarea,
  TableColumn,
} from '../components/ui';
import { useToast } from '../contexts/ToastContext';
import { useTheme } from '../contexts/ThemeContext';

interface DesignTokenSample {
  id: string;
  token: string;
  hex: string;
  role: string;
  status: 'Active' | 'Verified';
}

const tokenRows: DesignTokenSample[] = [
  { id: '1', token: 'Primary Forest', hex: '#09362B', role: 'Primary structural surface & brand forest', status: 'Verified' },
  { id: '2', token: 'Deep Forest', hex: '#05231C', role: 'Promotional bands & admin shell', status: 'Verified' },
  { id: '3', token: 'Primary Emerald', hex: '#00674F', role: 'Primary CTA & interactive focus', status: 'Active' },
  { id: '4', token: 'Accent Green', hex: '#19B77A', role: 'Confirmed payments & positive states', status: 'Active' },
];

export function FoundationPreviewPage(): JSX.Element {
  const { theme } = useTheme();
  const { pushToast } = useToast();
  const [activeTab, setActiveTab] = useState('primitives');
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const healthQuery = useQuery({
    queryKey: ['system-health'],
    queryFn: fetchSystemHealth,
    retry: 1,
  });

  const columns: TableColumn<DesignTokenSample>[] = [
    { key: 'token', header: 'Design Token', render: (r) => <span className="font-bold">{r.token}</span> },
    {
      key: 'hex',
      header: 'Swatch & Hex',
      render: (r) => (
        <div className="inline-flex items-center gap-2">
          <span
            className="inline-block h-4 w-4 border border-[var(--border-color)]"
            style={{ backgroundColor: r.hex }}
          />
          <span className="font-semibold">{r.hex}</span>
        </div>
      ),
    },
    { key: 'role', header: 'Usage', render: (r) => <span className="text-[var(--text-secondary)]">{r.role}</span> },
    {
      key: 'status',
      header: 'Status',
      align: 'right',
      render: (r) => <Badge variant={r.status === 'Active' ? 'info' : 'success'}>{r.status}</Badge>,
    },
  ];

  return (
    <div>
      {/* PAYROT-inspired Hero Band with Watermark & Sharp Square Geometry */}
      <section
        className="relative overflow-hidden border-b border-[var(--border-color)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
        style={{ background: 'var(--bg-hero-gradient)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none select-none text-center text-[64px] font-extrabold leading-none tracking-widest text-[#09362B]/10 dark:text-white/5 sm:text-[120px] lg:text-[170px]"
        >
          CREXENA
        </div>

        <div className="relative z-10 mx-auto -mt-4 max-w-6xl sm:-mt-10">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 lg:col-span-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-text)]">
                <Layers className="h-4 w-4" />
                Zero-Radius System
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Every button, card, input, modal, badge, and table cell strictly enforces 0px
                border-radius and Plus Jakarta Sans typography.
              </p>
            </div>

            <div className="border border-[var(--border-strong)] bg-[var(--bg-surface)] p-8 text-center lg:col-span-6">
              <Badge variant="info">Phase 2 — Foundation Verified</Badge>
              <h1 className="mt-4 text-3xl font-extrabold uppercase tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Fast Settlement, Institutional Precision
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Core full-stack foundation: Express + Prisma + PostgreSQL 18 double-entry ledger
                schema paired with a theme-aware React + Tailwind CSS design system.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                  onClick={() =>
                    pushToast({
                      variant: 'success',
                      title: 'Design System Active',
                      message: `Current theme: ${theme.toUpperCase()} · Font: Plus Jakarta Sans · Radius: 0px`,
                    })
                  }
                >
                  Trigger Toast Check
                </Button>
                <Button variant="navy" size="lg" onClick={() => setModalOpen(true)}>
                  Inspect Modal Primitive
                </Button>
              </div>
            </div>

            <div className="border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 lg:col-span-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Backend Health
                </span>
                <button
                  type="button"
                  onClick={() => void healthQuery.refetch()}
                  aria-label="Refresh health status"
                  className="border border-[var(--border-color)] p-1 text-[var(--text-secondary)] hover:border-[#00674F]"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${healthQuery.isFetching ? 'animate-spin' : ''}`} />
                </button>
              </div>

              {healthQuery.isLoading ? (
                <div className="mt-3 space-y-2">
                  <Skeleton className="h-5 w-28" />
                  <Skeleton className="h-4 w-full" />
                </div>
              ) : healthQuery.isError ? (
                <div className="mt-3 border border-[#DC2626] bg-[var(--danger-bg)] p-2.5 text-xs text-[var(--danger-text)]">
                  Backend offline or PostgreSQL unreachable. Start API on port 5000.
                </div>
              ) : (
                <div className="mt-3 space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#19B77A]">
                    <CheckCircle2 className="h-4 w-4" />
                    PostgreSQL Connected
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Mode: <span className="font-bold">{healthQuery.data?.data.gatewayMode}</span> ·
                    Latency: <span className="font-bold">{healthQuery.data?.data.database.latencyMs}ms</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Architectural Pillar Strip */}
      <section className="bg-[#05231C] px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3">
          <div className="border border-[#144D3E] bg-[#082A21] p-6">
            <Database className="h-5 w-5 text-[#19B77A]" />
            <h2 className="mt-3 text-base font-bold uppercase tracking-wide">
              Double-Entry Ledger
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B3DDD0]">
              Immutable journal transactions and balanced DEBIT/CREDIT postings with DECIMAL(36,18)
              precision.
            </p>
          </div>
          <div className="border border-[#144D3E] bg-[#082A21] p-6">
            <Lock className="h-5 w-5 text-[#19B77A]" />
            <h2 className="mt-3 text-base font-bold uppercase tracking-wide">
              AES-256-GCM Vault
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B3DDD0]">
              Provider credentials, TOTP seeds, and webhook secrets encrypted server-side and never
              serialized to clients.
            </p>
          </div>
          <div className="border border-[#144D3E] bg-[#082A21] p-6">
            <Shield className="h-5 w-5 text-[#19B77A]" />
            <h2 className="mt-3 text-base font-bold uppercase tracking-wide">
              Maker-Checker & KYC
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#B3DDD0]">
              Server-side 2FA payout enforcement, duplicate blockchain tx guards, and full KYC audit
              trails.
            </p>
          </div>
        </div>
      </section>

      {/* UI Primitives & Theme Verification Workbench */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-[var(--brand-text)]">
              Component & Token System
            </div>
            <h2 className="mt-1 text-2xl font-extrabold text-[var(--text-primary)]">
              UI Primitives & Responsive DataTable
            </h2>
          </div>
          <Button variant="outline" size="sm" onClick={() => setConfirmOpen(true)}>
            Open ConfirmDialog
          </Button>
        </div>

        <Tabs
          tabs={[
            { id: 'primitives', label: 'Buttons & Form Controls' },
            { id: 'tokens', label: 'Color Tokens Table' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        {activeTab === 'primitives' ? (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Card title="Buttons & Status Badges" subtitle="Sharp 0px corners across all interactive states">
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Blue</Button>
                <Button variant="navy">Navy Action</Button>
                <Button variant="success">Confirmed Green</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-5">
                <Badge variant="success">FINISHED</Badge>
                <Badge variant="info">CONFIRMING</Badge>
                <Badge variant="warning">WAITING</Badge>
                <Badge variant="danger">FAILED</Badge>
                <Badge variant="neutral">EXPIRED</Badge>
                <Badge variant="sandbox">SANDBOX</Badge>
              </div>
            </Card>

            <Card title="Form Inputs & Validation States" subtitle="Plus Jakarta Sans 14px crisp borders">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Input label="Settlement Currency" defaultValue="USD" helperText="Base fiat display" />
                <Select
                  label="Network"
                  options={[
                    { label: 'Bitcoin (BTC)', value: 'BTC' },
                    { label: 'Tether TRC20 (TRX)', value: 'USDT_TRC20' },
                    { label: 'Ethereum (ETH)', value: 'ETH' },
                  ]}
                />
              </div>
              <div className="mt-4">
                <Textarea label="Integration Note" placeholder="Enter memo or webhook verification note..." />
              </div>
            </Card>
          </div>
        ) : (
          <div className="mt-6">
            <DataTable
              columns={columns}
              data={tokenRows}
              keyExtractor={(row) => row.id}
            />
          </div>
        )}
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Sharp Rectangular Modal"
        subtitle="Zero border-radius, keyboard ESC accessible, Light & Dark theme ready."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary" size="sm" onClick={() => setModalOpen(false)}>
              Acknowledge
            </Button>
          </>
        }
      >
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          This modal demonstrates the CREXENA rectangular container geometry, crisp 1px border
          tokens, and exclusive Plus Jakarta Sans typography.
        </p>
      </Modal>

      <ConfirmDialog
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false);
          pushToast({ variant: 'info', title: 'Confirmed', message: 'Dialog confirmation executed.' });
        }}
        title="Confirm Foundation Action"
        description="Confirmation dialogs require explicit operator action for sensitive financial flows."
        confirmLabel="Proceed"
      />
    </div>
  );
}
