import { Link } from 'react-router-dom';
import { Code2, Play } from 'lucide-react';
import { PaynodeBrandedQrGraphic } from './PaynodeVisuals';

export function PublicCtaBand(): JSX.Element {
  return (
    <section className="relative bg-[linear-gradient(180deg,transparent_0%,transparent_48%,#041B15_48%,#041B15_100%)] px-4 pt-14 pb-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[28px] bg-[linear-gradient(135deg,#ECF7F3_0%,#D6EDE4_52%,#B3DDD0_100%)] px-6 py-12 text-center text-[#05231C] shadow-[0_28px_68px_rgba(4,27,21,0.28)] dark:border dark:border-[#144D3E] dark:bg-[linear-gradient(135deg,#0D3D31_0%,#082A21_55%,#06231B_100%)] dark:text-white sm:px-14 sm:py-14">
        <h2 className="text-2xl font-extrabold uppercase leading-[1.12] tracking-tight sm:text-3xl lg:text-[34px]">
          GET THE CONSOLE TO
          <br />
          SEND &amp; RECEIVE CRYPTO
          <br />
          GLOBALLY
        </h2>

        <div className="mt-7 flex justify-center">
          <PaynodeBrandedQrGraphic size={148} />
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            to="/auth/register"
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-left text-[#05231C] shadow-[0_10px_24px_rgba(4,27,21,0.12)] transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#00674F]/10 text-[#00674F]">
              <Play className="h-4 w-4 fill-current" />
            </span>
            <span className="leading-tight">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#3D6157]">
                Launch In
              </span>
              <span className="block text-xs font-extrabold">Sandbox Console</span>
            </span>
          </Link>

          <Link
            to="/docs"
            className="inline-flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 text-left text-[#05231C] shadow-[0_10px_24px_rgba(4,27,21,0.12)] transition-transform hover:-translate-y-0.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#05231C]/10 text-[#05231C]">
              <Code2 className="h-4 w-4" />
            </span>
            <span className="leading-tight">
              <span className="block text-[9px] font-semibold uppercase tracking-wider text-[#3D6157]">
                Explore
              </span>
              <span className="block text-xs font-extrabold">API Documentation</span>
            </span>
          </Link>
        </div>

        <div className="mt-7 text-[11px] font-bold uppercase tracking-[0.26em] text-[#09362B]/65 dark:text-[#B3DDD0]/75">
          CREXENA · DETERMINISTIC LEDGER
        </div>
      </div>
    </section>
  );
}
