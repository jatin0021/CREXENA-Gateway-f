import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from './contexts/ThemeContext';
import { ToastProvider } from './contexts/ToastContext';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, PublicOnlyRoute, RoleGuard } from './components/auth/RouteGuards';
import { PublicLayout } from './components/layout/PublicLayout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { AdminLayout } from './components/layout/AdminLayout';
import { DashboardFoundationPage } from './pages/DashboardFoundationPage';
import { AdminFoundationPage } from './pages/AdminFoundationPage';
import { HomePage } from './pages/public/HomePage';
import { ProductsPage } from './pages/public/ProductsPage';
import { AcceptCryptoPage } from './pages/public/AcceptCryptoPage';
import { ProductPaymentLinksPage } from './pages/public/ProductPaymentLinksPage';
import { CryptoApiPage } from './pages/public/CryptoApiPage';
import { SolutionInvoicesPage } from './pages/public/SolutionInvoicesPage';
import { SolutionSubscriptionsPage } from './pages/public/SolutionSubscriptionsPage';
import { SolutionButtonsPage } from './pages/public/SolutionButtonsPage';
import { SolutionWidgetsPage } from './pages/public/SolutionWidgetsPage';
import { SolutionMassPayoutsPage } from './pages/public/SolutionMassPayoutsPage';
import { SolutionDonationsPage } from './pages/public/SolutionDonationsPage';
import { SolutionPosPage } from './pages/public/SolutionPosPage';
import { IndustrySolutionPage } from './pages/public/IndustrySolutionPage';
import { CurrenciesPage } from './pages/public/CurrenciesPage';
import { SupportedNetworksPage } from './pages/public/SupportedNetworksPage';
import { PricingPage } from './pages/public/PricingPage';
import { SecurityPage } from './pages/public/SecurityPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { FaqPage } from './pages/public/FaqPage';
import { DocsPage } from './pages/public/DocsPage';
import { DocsApiPage } from './pages/public/DocsApiPage';
import { DocsIntegrationsPage } from './pages/public/DocsIntegrationsPage';
import { DocsWebhooksPage } from './pages/public/DocsWebhooksPage';
import { DocsSandboxPage } from './pages/public/DocsSandboxPage';
import { BlogPage } from './pages/public/BlogPage';
import { TermsPage } from './pages/public/TermsPage';
import { PrivacyPage } from './pages/public/PrivacyPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { VerifyEmailPage } from './pages/auth/VerifyEmailPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { SecurityAccountPage } from './pages/auth/SecurityAccountPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      refetchOnWindowFocus: false,
    },
  },
});

const ADMIN_ALLOWED_ROLES = ['SUPER_ADMIN', 'ADMIN', 'FINANCE', 'SUPPORT'];

function withPublicLayout(node: JSX.Element): JSX.Element {
  return <PublicLayout>{node}</PublicLayout>;
}

export function App(): JSX.Element {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <BrowserRouter>
              <Routes>
                {/* All Public Marketing, Product, Industry Solutions, Docs, Blog & Legal Pages */}
                <Route path="/" element={withPublicLayout(<HomePage />)} />
                <Route path="/products" element={withPublicLayout(<ProductsPage />)} />
                <Route path="/accept-crypto" element={withPublicLayout(<AcceptCryptoPage />)} />
                <Route
                  path="/products/payment-links"
                  element={withPublicLayout(<ProductPaymentLinksPage />)}
                />
                <Route path="/crypto-api" element={withPublicLayout(<CryptoApiPage />)} />
                <Route
                  path="/solutions/invoices"
                  element={withPublicLayout(<SolutionInvoicesPage />)}
                />
                <Route
                  path="/solutions/subscriptions"
                  element={withPublicLayout(<SolutionSubscriptionsPage />)}
                />
                <Route
                  path="/solutions/payment-buttons"
                  element={withPublicLayout(<SolutionButtonsPage />)}
                />
                <Route
                  path="/solutions/payment-widgets"
                  element={withPublicLayout(<SolutionWidgetsPage />)}
                />
                <Route
                  path="/solutions/mass-payouts"
                  element={withPublicLayout(<SolutionMassPayoutsPage />)}
                />
                <Route
                  path="/solutions/donations"
                  element={withPublicLayout(<SolutionDonationsPage />)}
                />
                <Route path="/solutions/pos" element={withPublicLayout(<SolutionPosPage />)} />
                <Route
                  path="/solutions/ecommerce"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="ecommerce" />)}
                />
                <Route
                  path="/solutions/saas"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="saas" />)}
                />
                <Route
                  path="/solutions/digital-services"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="digital-services" />)}
                />
                <Route
                  path="/solutions/gaming"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="gaming" />)}
                />
                <Route
                  path="/solutions/online-businesses"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="online-businesses" />)}
                />
                <Route
                  path="/solutions/nonprofits"
                  element={withPublicLayout(<IndustrySolutionPage industryKey="nonprofits" />)}
                />
                <Route path="/currencies" element={withPublicLayout(<CurrenciesPage />)} />
                <Route
                  path="/currencies/networks"
                  element={withPublicLayout(<SupportedNetworksPage />)}
                />
                <Route path="/pricing" element={withPublicLayout(<PricingPage />)} />
                <Route path="/security" element={withPublicLayout(<SecurityPage />)} />
                <Route path="/about" element={withPublicLayout(<AboutPage />)} />
                <Route path="/contact" element={withPublicLayout(<ContactPage />)} />
                <Route path="/faq" element={withPublicLayout(<FaqPage />)} />
                <Route path="/docs" element={withPublicLayout(<DocsPage />)} />
                <Route path="/docs/api" element={withPublicLayout(<DocsApiPage />)} />
                <Route path="/docs/integrations" element={withPublicLayout(<DocsIntegrationsPage />)} />
                <Route path="/docs/webhooks" element={withPublicLayout(<DocsWebhooksPage />)} />
                <Route path="/docs/sandbox" element={withPublicLayout(<DocsSandboxPage />)} />
                <Route path="/blog" element={withPublicLayout(<BlogPage />)} />
                <Route path="/blog/:slug" element={withPublicLayout(<BlogPage />)} />
                <Route path="/legal/terms" element={withPublicLayout(<TermsPage />)} />
                <Route path="/legal/privacy" element={withPublicLayout(<PrivacyPage />)} />

                {/* Phase 4 Authentication Pages */}
                <Route
                  path="/auth/login"
                  element={
                    <PublicOnlyRoute>
                      <LoginPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route
                  path="/auth/register"
                  element={
                    <PublicOnlyRoute>
                      <RegisterPage />
                    </PublicOnlyRoute>
                  }
                />
                <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
                <Route path="/auth/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/auth/reset-password" element={<ResetPasswordPage />} />

                {/* Protected Merchant Dashboard Routes */}
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <DashboardFoundationPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/security"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <SecurityAccountPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/dashboard/*"
                  element={
                    <ProtectedRoute>
                      <DashboardLayout>
                        <DashboardFoundationPage />
                      </DashboardLayout>
                    </ProtectedRoute>
                  }
                />

                {/* Protected Admin Operations Routes with RBAC RoleGuard */}
                <Route
                  path="/admin/*"
                  element={
                    <ProtectedRoute>
                      <RoleGuard allowedRoles={ADMIN_ALLOWED_ROLES}>
                        <AdminLayout>
                          <AdminFoundationPage />
                        </AdminLayout>
                      </RoleGuard>
                    </ProtectedRoute>
                  }
                />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
