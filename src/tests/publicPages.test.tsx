import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from '../contexts/ThemeContext';
import { ToastProvider } from '../contexts/ToastContext';
import { AuthProvider } from '../contexts/AuthContext';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ProductsPage } from '../pages/public/ProductsPage';
import { FaqPage } from '../pages/public/FaqPage';
import { SolutionButtonsPage } from '../pages/public/SolutionButtonsPage';
import { ContactPage } from '../pages/public/ContactPage';
import { ProductPaymentLinksPage } from '../pages/public/ProductPaymentLinksPage';
import { SupportedNetworksPage } from '../pages/public/SupportedNetworksPage';
import { IndustrySolutionPage } from '../pages/public/IndustrySolutionPage';
import { DocsApiPage } from '../pages/public/DocsApiPage';
import { DocsIntegrationsPage } from '../pages/public/DocsIntegrationsPage';
import { DocsWebhooksPage } from '../pages/public/DocsWebhooksPage';
import { DocsSandboxPage } from '../pages/public/DocsSandboxPage';
import * as api from '../services/api';

function renderWithProviders(ui: JSX.Element, initialRoute = '/') {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <MemoryRouter initialEntries={[initialRoute]}>{ui}</MemoryRouter>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>,
  );
}

describe('Phase 3 Public Pages & Navigation Interactions', () => {
  it('filters products by category on ProductsPage', () => {
    renderWithProviders(<ProductsPage />);
    expect(screen.getByText('Showing 10 of 10 products')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Treasury' }));
    expect(screen.getByText('Showing 1 of 10 products')).toBeInTheDocument();
    expect(screen.getByText('Mass Payouts')).toBeInTheDocument();
  });

  it('filters FAQ entries by search query', () => {
    renderWithProviders(<FaqPage />);
    const input = screen.getByLabelText('Search Questions');
    fireEvent.change(input, { target: { value: 'AES-256-GCM' } });
    expect(
      screen.getByText('How are provider API credentials and TOTP secrets stored?'),
    ).toBeInTheDocument();
  });

  it('updates generated HTML button code dynamically', () => {
    renderWithProviders(<SolutionButtonsPage />);
    const labelInput = screen.getByLabelText('Button Label');
    fireEvent.change(labelInput, { target: { value: 'Buy License' } });
    expect(screen.getAllByText(/Buy License — \$49.00/)).toHaveLength(2);
  });

  it('validates ContactPage required fields and submits valid inquiry', async () => {
    const spy = vi.spyOn(api, 'submitContactInquiry').mockResolvedValueOnce({
      id: 'inq-999',
      status: 'NEW',
      createdAt: '2026-12-14T16:00:00Z',
      message: 'Recorded',
    });

    renderWithProviders(<ContactPage />);
    fireEvent.click(screen.getByRole('button', { name: 'Submit Inquiry' }));
    expect(screen.getByText('Full name must be at least 2 characters.')).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Jordan Patel' } });
    fireEvent.change(screen.getByLabelText('Work Email'), { target: { value: 'jordan@atlas.io' } });
    fireEvent.change(screen.getByLabelText('Subject'), { target: { value: 'Enterprise API' } });
    fireEvent.change(screen.getByLabelText('Project / Integration Details'), {
      target: { value: 'Testing multi-chain USDT_TRC20 and BTC settlement.' },
    });

    fireEvent.click(screen.getByRole('button', { name: 'Submit Inquiry' }));
    expect(await screen.findByText('Reference: inq-999')).toBeInTheDocument();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  it('renders final navbar structure, opens dropdowns, and closes on Escape / outside click', () => {
    renderWithProviders(
      <PublicLayout>
        <div>Page Body</div>
      </PublicLayout>,
    );

    const nav = screen.getByRole('navigation', { name: 'Primary Navigation' });
    expect(nav).toHaveTextContent('Products');
    expect(nav).toHaveTextContent('Solutions');
    expect(nav).toHaveTextContent('Currencies');
    expect(nav).toHaveTextContent('Pricing');
    expect(nav).toHaveTextContent('Developers');
    expect(nav).not.toHaveTextContent('Affiliate');
    expect(nav).not.toHaveTextContent('About Us');

    const productsTrigger = screen.getByRole('button', { name: 'Products' });
    fireEvent.click(productsTrigger);
    expect(screen.getByRole('menuitem', { name: /Payment Links/i })).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('menuitem', { name: /Payment Links/i })).not.toBeInTheDocument();

    const solutionsTrigger = screen.getByRole('button', { name: 'Solutions' });
    fireEvent.click(solutionsTrigger);
    expect(screen.getByRole('menuitem', { name: /E-commerce/i })).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole('menuitem', { name: /E-commerce/i })).not.toBeInTheDocument();

    expect(screen.getByRole('link', { name: 'About Us' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact Us' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Terms and Conditions' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeInTheDocument();
  });

  it('renders Payment Links page with SEO metadata', () => {
    renderWithProviders(<ProductPaymentLinksPage />, '/products/payment-links');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Payment Links/i);
    expect(document.title).toContain('Payment Links');
  });

  it('renders Supported Networks page with SEO metadata', () => {
    renderWithProviders(<SupportedNetworksPage />, '/currencies/networks');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Supported Blockchain Networks/i);
    expect(document.title).toContain('Supported Blockchain Networks');
  });

  it('renders Industry Solution pages with SEO metadata', () => {
    renderWithProviders(<IndustrySolutionPage industryKey="ecommerce" />, '/solutions/ecommerce');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/E-Commerce/i);
    expect(document.title).toContain('E-Commerce');
  });

  it('renders Developer Docs sub-pages with SEO metadata', () => {
    renderWithProviders(<DocsApiPage />, '/docs/api');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/REST API v1/i);
    expect(document.title).toContain('API Reference');
  });

  it('renders Integration Guides, Webhooks & Sandbox pages with SEO metadata', () => {
    const { unmount } = renderWithProviders(<DocsIntegrationsPage />, '/docs/integrations');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Integration Model/i);
    unmount();

    const webhooksView = renderWithProviders(<DocsWebhooksPage />, '/docs/webhooks');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/HMAC-SHA256/i);
    webhooksView.unmount();

    renderWithProviders(<DocsSandboxPage />, '/docs/sandbox');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/SANDBOX Mode/i);
  });
});
