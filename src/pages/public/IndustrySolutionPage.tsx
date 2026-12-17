import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Workflow } from 'lucide-react';
import { industrySolutionsMap } from '../../data/industrySolutions';
import { PageHeroBanner } from '../../components/public/PageHeroBanner';
import { PageSeo } from '../../components/public/PageSeo';
import { PageFaqSection } from '../../components/public/PageFaqSection';
import { PublicCtaBand } from '../../components/public/PublicCtaBand';
import { Badge, Button, Card } from '../../components/ui';

export function IndustrySolutionPage({ industryKey }: { industryKey: string }): JSX.Element {
  const spec = industrySolutionsMap[industryKey] ?? industrySolutionsMap.ecommerce;

  const workflowPanel = (
    <Card
      title={spec.exampleWorkflow.scenarioTitle}
      subtitle="Illustrative gateway workflow — non-custodial crypto acceptance & settlement"
      action={<Badge variant="info">WORKFLOW</Badge>}
    >
      <div className="space-y-3">
        {spec.exampleWorkflow.steps.map((step, index) => (
          <div
            key={step.label}
            className="flex items-start gap-3 rounded-xl border border-[var(--border-color)] bg-[var(--bg-subtle)] p-4 text-xs"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#00674F] text-[11px] font-extrabold text-white">
              {index + 1}
            </span>
            <div>
              <div className="font-extrabold text-[var(--brand-text)]">{step.label}</div>
              <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const challengesPanel = (
    <div className="space-y-4">
      <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
        {spec.challengesTitle}
      </h2>
      <div className="space-y-3">
        {spec.challenges.map((ch) => (
          <div
            key={ch.title}
            className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] p-5 shadow-[0_10px_24px_-18px_rgba(5,35,28,0.18)]"
          >
            <div className="text-sm font-bold text-[var(--text-primary)]">{ch.title}</div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{ch.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div>
      <PageSeo title={spec.seoTitle} description={spec.seoDescription} path={spec.route} />

      <PageHeroBanner
        badge={spec.badge}
        title={spec.h1}
        description={spec.intro}
        primaryCtaLabel="Get Started"
        primaryCtaTo="/auth/register"
        secondaryCtaLabel="View All Products"
        secondaryCtaTo="/products"
      />

      {/* Varied Primary Section Layout */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {spec.layoutVariant === 'cards-top' ? (
          <div className="space-y-10">
            <div>
              <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                {spec.challengesTitle}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                {spec.challenges.map((ch) => (
                  <Card key={ch.title} title={ch.title}>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{ch.detail}</p>
                  </Card>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7">{workflowPanel}</div>
              <div className="space-y-4 lg:col-span-5">
                <Card title={spec.crexenaFitTitle}>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {spec.crexenaFitBody}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-secondary)]">
                    {spec.howCryptoHelps.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            </div>
          </div>
        ) : spec.layoutVariant === 'timeline-split' ? (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              {workflowPanel}
              <Card title={spec.crexenaFitTitle}>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {spec.crexenaFitBody}
                </p>
              </Card>
            </div>
            <div className="space-y-6 lg:col-span-6">
              {challengesPanel}
              <Card title="How Cryptocurrency Acceptance Helps">
                <ul className="space-y-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {spec.howCryptoHelps.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              {challengesPanel}
              <Card title={spec.crexenaFitTitle}>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                  {spec.crexenaFitBody}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[var(--border-color)] pt-3 text-xs text-[var(--text-secondary)]">
                  {spec.howCryptoHelps.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="lg:col-span-6">{workflowPanel}</div>
          </div>
        )}
      </section>

      {/* Relevant CREXENA Products & Integration Possibilities */}
      <section className="bg-[#05231C] px-4 py-16 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <div>
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-white">
              Tools Used in This Industry
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {spec.recommendedProducts.map((prod) => (
                <div
                  key={prod.to}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0A3027] p-6 transition-all hover:border-[#19B77A]/50"
                >
                  <div>
                    <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                      {prod.name}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#D6EEE5]">{prod.role}</p>
                  </div>
                  <Link
                    to={prod.to}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#94DFC2] hover:underline"
                  >
                    <span>Explore {prod.name}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-[#072B23] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  Potential Business Benefits
                </h3>
                <ShieldCheck className="h-4 w-4 text-[#19B77A]" />
              </div>
              <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#D6EEE5]">
                {spec.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#19B77A]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#072B23] p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-sm font-extrabold uppercase tracking-wide text-white">
                  Integration Possibilities
                </h3>
                <Workflow className="h-4 w-4 text-[#94DFC2]" />
              </div>
              <div className="mt-4 space-y-3">
                {spec.integrationOptions.map((opt) => (
                  <div
                    key={opt.mode}
                    className="rounded-xl border border-white/10 bg-[#0A3027] p-4 text-xs"
                  >
                    <div className="flex items-center gap-1.5 font-bold text-white">
                      <Layers className="h-3.5 w-3.5 text-[#19B77A]" />
                      <span>{opt.mode}</span>
                    </div>
                    <p className="mt-1 text-[#D6EEE5]">{opt.summary}</p>
                    <Link
                      to={opt.to}
                      className="mt-2 inline-flex items-center gap-1 font-bold text-[#94DFC2] hover:underline"
                    >
                      <span>{opt.linkLabel}</span>
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#19B77A]/30 bg-gradient-to-r from-[#0A3027] to-[#00674F]/40 p-6">
            <div>
              <div className="text-sm font-extrabold text-white">
                Ready to configure CREXENA for your payment workflow?
              </div>
              <div className="mt-1 text-xs text-[#D6EEE5]">
                Create an account to explore SANDBOX mode or contact our integration engineers.
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/auth/register">
                <Button variant="primary" size="md" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Get Started
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="md" className="border-white/30 bg-white/10 text-white hover:bg-white/20">
                  Contact Support
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PageFaqSection
        title={`${spec.badge} FAQ`}
        subtitle="Clear answers on gateway scope, settlement accounting, and integration options."
        items={spec.faqs}
      />

      <PublicCtaBand />
    </div>
  );
}
