import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount, useBalance, useDisconnect } from 'wagmi';

const shortenAddress = (address = '') => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const formatEth = (value) => {
  const amount = Number.parseFloat(value ?? '0');
  return Number.isFinite(amount) ? amount.toFixed(4) : '0.0000';
};

function WalletDashboard() {
  const { address, chain, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { data: balance, isLoading } = useBalance({
    address,
    query: {
      enabled: Boolean(address),
    },
  });

  return (
    <main className="min-h-screen bg-[#070a0f] text-slate-100">
      <header className="border-b border-white/10 bg-[#070a0f]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-cyan-300">
              Wallet Console
            </p>
            <h1 className="mt-1 text-xl font-semibold text-white sm:text-2xl">
              Web3 钱包仪表盘
            </h1>
          </div>
          <ConnectButton />
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-8 px-5 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
        <div className="flex min-h-[420px] flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-cyan-950/20 sm:p-8">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_22px_rgba(34,211,238,0.85)]" />
              <span className="text-sm text-slate-300">
                {isConnected ? '钱包已连接' : '等待连接钱包'}
              </span>
            </div>
            <h2 className="mt-8 max-w-2xl text-4xl font-semibold leading-tight text-white sm:text-6xl">
              连接钱包后查看账户资产状态
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-400">
              支持 Ethereum mainnet 与 Sepolia 测试网，余额会随当前账户自动刷新。
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Network</p>
              <p className="mt-2 text-lg font-medium text-slate-100">
                {chain?.name ?? '未选择'}
              </p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Status</p>
              <p className="mt-2 text-lg font-medium text-slate-100">
                {isConnected ? 'Connected' : 'Offline'}
              </p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">Chains</p>
              <p className="mt-2 text-lg font-medium text-slate-100">Mainnet / Sepolia</p>
            </div>
          </div>
        </div>

        <aside className="rounded-lg border border-white/10 bg-[#0d121b] p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-slate-400">当前账户</p>
              <h2 className="mt-1 text-2xl font-semibold text-white">Account</h2>
            </div>
            <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200">
              ETH
            </span>
          </div>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm text-slate-400">钱包地址</p>
              <p className="mt-2 break-all rounded-md bg-black/25 px-4 py-3 font-mono text-lg text-slate-100">
                {isConnected ? shortenAddress(address) : '未连接'}
              </p>
            </div>

            <div>
              <p className="text-sm text-slate-400">ETH 余额</p>
              <div className="mt-2 rounded-md bg-black/25 px-4 py-5">
                <p className="text-4xl font-semibold tracking-tight text-white">
                  {isConnected
                    ? isLoading
                      ? '加载中'
                      : formatEth(balance?.formatted)
                    : '0.0000'}
                </p>
                <p className="mt-2 text-sm text-slate-500">{balance?.symbol ?? 'ETH'}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => disconnect()}
              disabled={!isConnected}
              className="w-full rounded-md border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-300/50 hover:bg-cyan-300/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              断开钱包连接
            </button>
          </div>
        </aside>
      </section>
    </main>
  );
}

export default function App() {
  return <WalletDashboard />;
}
