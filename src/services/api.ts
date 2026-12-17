import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

const rawBaseURL = import.meta.env.VITE_API_BASE_URL || '/api/v1';
const baseURL = rawBaseURL.replace(/\/+$/, '');

export const AUTH_STORAGE_KEY = 'paynode_auth';

export interface StoredAuthTokens {
  accessToken: string;
  refreshToken: string;
}

export function readStoredTokens(): StoredAuthTokens | null {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredAuthTokens>;
    if (parsed.accessToken && parsed.refreshToken) {
      return { accessToken: parsed.accessToken, refreshToken: parsed.refreshToken };
    }
    return null;
  } catch {
    return null;
  }
}

export function writeStoredTokens(tokens: StoredAuthTokens | null): void {
  try {
    if (!tokens) {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } else {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(tokens));
    }
  } catch {
    // ignore storage restriction
  }
}

let onAuthExpiredCallback: (() => void) | null = null;
export function setAuthExpiredHandler(cb: () => void): void {
  onAuthExpiredCallback = cb;
}

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const tokens = readStoredTokens();
  if (tokens?.accessToken && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${tokens.accessToken}`;
  }
  return config;
});

let refreshPromise: Promise<StoredAuthTokens | null> | null = null;

async function performRefresh(): Promise<StoredAuthTokens | null> {
  const tokens = readStoredTokens();
  if (!tokens?.refreshToken) return null;
  try {
    const res = await axios.post<{
      success: boolean;
      data: { accessToken: string; refreshToken: string };
    }>(`${baseURL}/auth/refresh`, { refreshToken: tokens.refreshToken });

    const nextTokens: StoredAuthTokens = {
      accessToken: res.data.data.accessToken,
      refreshToken: res.data.data.refreshToken,
    };
    writeStoredTokens(nextTokens);
    return nextTokens;
  } catch {
    writeStoredTokens(null);
    onAuthExpiredCallback?.();
    return null;
  }
}

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    const url = originalRequest?.url || '';
    const isAuthMutation =
      url.includes('/auth/login') ||
      url.includes('/auth/register') ||
      url.includes('/auth/refresh') ||
      url.includes('/auth/2fa/verify-login');

    if (error.response?.status === 401 && originalRequest && !originalRequest._retry && !isAuthMutation) {
      originalRequest._retry = true;
      if (!refreshPromise) {
        refreshPromise = performRefresh().finally(() => {
          refreshPromise = null;
        });
      }
      const nextTokens = await refreshPromise;
      if (nextTokens?.accessToken) {
        originalRequest.headers.Authorization = `Bearer ${nextTokens.accessToken}`;
        return apiClient(originalRequest);
      }
    }

    return Promise.reject(error);
  },
);

// ============================================================================
// PUBLIC TYPES & API
// ============================================================================

export interface HealthResponse {
  success: boolean;
  data: {
    service: string;
    version: string;
    environment: string;
    gatewayMode: 'SANDBOX' | 'LIVE';
    timestamp: string;
    uptimeSeconds: number;
    database: {
      engine: string;
      connected: boolean;
      latencyMs: number;
    };
  };
}

export interface PublicCurrency {
  id: string;
  symbol: string;
  assetCode: string;
  name: string;
  contractAddress: string | null;
  decimals: number;
  minPaymentAmount: string;
  maxPaymentAmount: string;
  minPayoutAmount: string;
  payoutFeeFixed: string;
  platformFeePercent: string;
  isPayoutEnabled: boolean;
  network: {
    code: string;
    name: string;
    requiredConfirmations: number;
    isTestnetSupported: boolean;
  };
  rateUsd: string | null;
  rateSource: string | null;
  rateUpdatedAt: string | null;
}

export interface PublicPlatformStats {
  supportedNetworks: number;
  supportedCurrencies: number;
  paymentOrdersCount: number;
  gatewayMode: 'SANDBOX' | 'LIVE';
  defaultPlatformFeePercent: string;
}

export interface ContactInquiryPayload {
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
}

export interface ContactInquiryResponse {
  success: boolean;
  data: {
    id: string;
    status: string;
    createdAt: string;
    message: string;
  };
}

export async function fetchSystemHealth(): Promise<HealthResponse> {
  const response = await apiClient.get<HealthResponse>('/health');
  return response.data;
}

export async function fetchPublicCurrencies(params?: {
  network?: string;
  search?: string;
  payoutEnabled?: boolean;
}): Promise<PublicCurrency[]> {
  const query: Record<string, string> = {};
  if (params?.network && params?.network !== 'ALL') query.network = params.network;
  if (params?.search) query.search = params.search;
  if (params?.payoutEnabled !== undefined) {
    query.payoutEnabled = String(params.payoutEnabled);
  }
  const response = await apiClient.get<{ success: boolean; data: PublicCurrency[] }>(
    '/public/currencies',
    { params: query },
  );
  return response.data.data;
}

export async function fetchPublicStats(): Promise<PublicPlatformStats> {
  const response = await apiClient.get<{ success: boolean; data: PublicPlatformStats }>(
    '/public/stats',
  );
  return response.data.data;
}

export async function submitContactInquiry(
  payload: ContactInquiryPayload,
): Promise<ContactInquiryResponse['data']> {
  const response = await apiClient.post<ContactInquiryResponse>('/public/contact', payload);
  return response.data.data;
}

// ============================================================================
// AUTHENTICATION, SESSIONS, PROFILE & RBAC TYPES & API
// ============================================================================

export interface AuthUser {
  id: string;
  email: string;
  status: string;
  kycStatus: string;
  emailVerifiedAt: string | null;
  twoFactorEnabled: boolean;
  roles: string[];
  permissions: string[];
  profile: {
    fullName: string;
    companyName: string | null;
    websiteUrl: string | null;
    countryCode: string | null;
    defaultFiatCurrency: string;
    settlementMode: string;
    avatarInitials: string | null;
    timezone: string;
  } | null;
}

export interface LoginResponseData {
  requiresTwoFactor: boolean;
  challengeToken?: string;
  accessToken?: string;
  refreshToken?: string;
  user?: AuthUser;
}

export interface UserSessionDto {
  id: string;
  ipAddress: string | null;
  userAgent: string | null;
  deviceLabel: string | null;
  isRevoked: boolean;
  isCurrent: boolean;
  isActive: boolean;
  expiresAt: string;
  lastUsedAt: string;
  createdAt: string;
}

export interface LoginHistoryDto {
  id: string;
  emailAttempted: string;
  ipAddress: string | null;
  userAgent: string | null;
  success: boolean;
  failureReason: string | null;
  createdAt: string;
}

export interface AdminSecurityOverviewDto {
  totalUsers: number;
  activeUsers: number;
  activeSessions: number;
  recentAudits: Array<{
    id: string;
    action: string;
    resourceType: string;
    createdAt: string;
  }>;
}

export async function registerAccount(payload: {
  email: string;
  password: string;
  fullName: string;
  companyName?: string;
}): Promise<{ userId: string; email: string; status: string; message: string }> {
  const res = await apiClient.post('/auth/register', payload);
  return res.data.data;
}

export async function verifyEmailToken(token: string): Promise<{ message: string }> {
  const res = await apiClient.post('/auth/verify-email', { token });
  return res.data.data;
}

export async function resendVerificationEmail(email: string): Promise<{ message: string }> {
  const res = await apiClient.post('/auth/resend-verification', { email });
  return res.data.data;
}

export async function loginAccount(payload: {
  email: string;
  password: string;
}): Promise<LoginResponseData> {
  const res = await apiClient.post('/auth/login', payload);
  return res.data.data;
}

export async function verifyTwoFactorLogin(payload: {
  challengeToken: string;
  code: string;
}): Promise<{ accessToken: string; refreshToken: string; user: AuthUser }> {
  const res = await apiClient.post('/auth/2fa/verify-login', payload);
  return res.data.data;
}

export async function logoutAccount(): Promise<void> {
  await apiClient.post('/auth/logout');
}

export async function forgotPassword(email: string): Promise<{ message: string }> {
  const res = await apiClient.post('/auth/forgot-password', { email });
  return res.data.data;
}

export async function resetPassword(payload: {
  token: string;
  newPassword: string;
}): Promise<{ message: string }> {
  const res = await apiClient.post('/auth/reset-password', payload);
  return res.data.data;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const res = await apiClient.get('/auth/me');
  return res.data.data;
}

export async function updateUserProfile(payload: {
  fullName?: string;
  companyName?: string | null;
  websiteUrl?: string | null;
  countryCode?: string | null;
  defaultFiatCurrency?: 'USD' | 'EUR' | 'GBP';
  timezone?: string;
}): Promise<AuthUser> {
  const res = await apiClient.patch('/users/profile', payload);
  return res.data.data;
}

export async function changePassword(payload: {
  currentPassword: string;
  newPassword: string;
}): Promise<{ message: string }> {
  const res = await apiClient.post('/auth/change-password', payload);
  return res.data.data;
}

export async function setupTwoFactor(): Promise<{ otpauthUri: string; manualSecret: string }> {
  const res = await apiClient.post('/auth/2fa/setup');
  return res.data.data;
}

export async function enableTwoFactor(code: string): Promise<{ enabled: boolean; backupCodes: string[] }> {
  const res = await apiClient.post('/auth/2fa/enable', { code });
  return res.data.data;
}

export async function disableTwoFactor(payload: {
  password: string;
  code: string;
}): Promise<{ enabled: boolean }> {
  const res = await apiClient.post('/auth/2fa/disable', payload);
  return res.data.data;
}

export async function fetchSessions(): Promise<UserSessionDto[]> {
  const res = await apiClient.get('/auth/sessions');
  return res.data.data;
}

export async function revokeSession(sessionId: string): Promise<{ revokedSessionId: string }> {
  const res = await apiClient.delete(`/auth/sessions/${sessionId}`);
  return res.data.data;
}

export async function revokeOtherSessions(): Promise<{ revokedCount: number }> {
  const res = await apiClient.delete('/auth/sessions');
  return res.data.data;
}

export async function fetchLoginHistory(): Promise<LoginHistoryDto[]> {
  const res = await apiClient.get('/auth/login-history');
  return res.data.data;
}

export async function fetchAdminSecurityOverview(): Promise<AdminSecurityOverviewDto> {
  const res = await apiClient.get('/admin/security/overview');
  return res.data.data;
}
