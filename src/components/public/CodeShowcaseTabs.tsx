import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Tabs, Button } from '../ui';
import { useToast } from '../../contexts/ToastContext';

const codeSnippets: Record<string, { label: string; code: string }> = {
  curl: {
    label: 'cURL',
    code: `# 1. List active Tron-network assets and live USD rates
curl -s "https://api.crexena.io/api/v1/public/currencies?network=TRX"

# 2. Authenticate merchant session to obtain JWT access & refresh tokens
curl -X POST https://api.crexena.io/api/v1/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "merchant@crexena.io",
    "password": "YourSecurePassword123"
  }'`,
  },
  node: {
    label: 'Node.js',
    code: `// Fetch live network-scoped currencies and exchange rates from PostgreSQL
const res = await fetch("https://api.crexena.io/api/v1/public/currencies?payoutEnabled=true");
const { success, data: currencies } = await res.json();

if (success) {
  for (const asset of currencies) {
    console.log(asset.assetCode, asset.network.code, asset.rateUsd);
  }
}`,
  },
  python: {
    label: 'Python',
    code: `import requests

# Probe service & PostgreSQL health plus active gateway mode (SANDBOX / LIVE)
health = requests.get("https://api.crexena.io/api/v1/health", timeout=10).json()
print("Gateway mode:", health["data"]["gatewayMode"])

# Fetch live platform counts
stats = requests.get("https://api.crexena.io/api/v1/public/stats", timeout=10).json()
print("Networks:", stats["data"]["supportedNetworks"], "Currencies:", stats["data"]["supportedCurrencies"])`,
  },
};

export function CodeShowcaseTabs(): JSX.Element {
  const [lang, setLang] = useState('curl');
  const [copied, setCopied] = useState(false);
  const { pushToast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeSnippets[lang].code);
      setCopied(true);
      pushToast({ variant: 'success', title: 'Snippet Copied', message: `${codeSnippets[lang].label} example copied.` });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      pushToast({ variant: 'warning', title: 'Clipboard Blocked', message: 'Select and copy the snippet manually.' });
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-[#144D3E] bg-[#05231C] text-white shadow-[0_20px_50px_rgba(5,35,28,0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#144D3E] bg-[#082A21] px-4 py-1">
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#19B77A]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#00674F]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#B3DDD0]/60" />
          </div>
          <Tabs
            tabs={[
              { id: 'curl', label: 'cURL' },
              { id: 'node', label: 'Node.js' },
              { id: 'python', label: 'Python' },
            ]}
            activeTab={lang}
            onChange={setLang}
          />
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void handleCopy()}
          className="my-1 text-[#B3DDD0] hover:bg-[#0C372C] hover:text-white"
          leftIcon={copied ? <Check className="h-3.5 w-3.5 text-[#19B77A]" /> : <Copy className="h-3.5 w-3.5" />}
        >
          {copied ? 'Copied' : 'Copy Code'}
        </Button>
      </div>
      <pre className="overflow-x-auto p-5 text-xs leading-relaxed text-[#E3F3ED]">
        <code>{codeSnippets[lang].code}</code>
      </pre>
    </div>
  );
}
