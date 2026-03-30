import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  StatusDot,
  SectionLabel,
  CardGlass,
  ActionBadge,
  ChainBadge,
} from "@/components/PolicyEngine/shared";
import { cn } from "@/lib/utils";

const accounts = [
  {
    name: "Trading",
    address: "0x7a3f...8b2e",
    chains: ["ETH", "ARB", "BASE"],
    value: "$2,450,000",
    operators: 2,
    status: "success" as const,
    active: true,
  },
  {
    name: "Yield",
    address: "0x1b4c...3d7a",
    chains: ["ETH", "BASE"],
    value: "$890,000",
    operators: 1,
    status: "warning" as const,
    active: false,
  },
  {
    name: "Treasury",
    address: "0x9e2d...5f1c",
    chains: ["ETH"],
    value: "$5,200,000",
    operators: 0,
    status: "success" as const,
    active: false,
  },
];

const transactions = [
  {
    time: "2m ago",
    operator: "trader-1.eth",
    action: "SWAP",
    protocol: "Uniswap v3",
    chain: "ETH",
    assets: "50,000 USDC → 24.8 WETH",
    status: "executed",
  },
  {
    time: "14m ago",
    operator: "yield-bot",
    action: "SUPPLY",
    protocol: "Morpho Blue",
    chain: "ETH",
    assets: "200,000 USDC",
    status: "executed",
  },
  {
    time: "1h ago",
    operator: "trader-1.eth",
    action: "BORROW",
    protocol: "Aave v3",
    chain: "ARB",
    assets: "100,000 USDC",
    status: "queued",
  },
  {
    time: "2h ago",
    operator: "trader-1.eth",
    action: "TRANSFER",
    protocol: "—",
    chain: "ETH",
    assets: "75,000 USDC → 0x3a1f...9c2",
    status: "blocked",
  },
  {
    time: "5h ago",
    operator: "yield-bot",
    action: "WITHDRAW",
    protocol: "Aave v3",
    chain: "BASE",
    assets: "150,000 USDC",
    status: "executed",
  },
  {
    time: "Yesterday",
    operator: "trader-1.eth",
    action: "APPROVE",
    protocol: "Uniswap v3",
    chain: "ETH",
    assets: "WETH (unlimited)",
    status: "executed",
  },
];

const metrics = [
  { label: "Active Policies", value: "12", indicator: "success" as const },
  { label: "Operators", value: "3", indicator: null },
  { label: "Blocked (7d)", value: "2", indicator: "error" as const },
  { label: "Policy Coverage", value: "94%", indicator: "success" as const },
  { label: "Next Expiry", value: "12d", indicator: null },
];

const alerts = [
  {
    type: "warning" as const,
    title: "Policy Expiring",
    desc: "wstETH token control expires in 36 hours",
  },
  {
    type: "info" as const,
    title: "Operator Pending",
    desc: "New operator alex@fund.com awaiting approval",
  },
  {
    type: "error" as const,
    title: "Unusual Pattern",
    desc: "trader-1.eth: 3 blocked txns in last hour",
  },
];

const STATUS_COLORS: Record<string, string> = {
  executed: "text-emerald-400",
  queued: "text-amber-400",
  blocked: "text-red-400",
  cancelled: "text-zinc-500",
};

const ALERT_BORDER_COLORS: Record<string, string> = {
  warning: "border-l-2 border-l-amber-400",
  info: "border-l-2 border-l-blue-400",
  error: "border-l-2 border-l-red-400",
};

function AccountCard({
  account,
}: {
  account: (typeof accounts)[number];
}) {
  return (
    <CardGlass
      className={cn(
        "p-4 cursor-pointer transition-colors hover:bg-zinc-900",
        account.active && "border-l-2 border-l-[#F0F0F3]",
      )}
    >
      <div className="flex items-center gap-2 mb-1">
        <StatusDot variant={account.status} />
        <span className="font-display font-light text-base">
          {account.name}
        </span>
      </div>
      <p className="font-body text-xs font-normal text-zinc-400 truncate mb-2">
        {account.address}
      </p>
      <div className="flex items-center gap-1 mb-2">
        {account.chains.map((chain) => (
          <ChainBadge key={chain} chain={chain} />
        ))}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-display font-light text-lg">
          {account.value}
        </span>
        <span className="font-body font-normal text-xs text-zinc-400">
          {account.operators} operators
        </span>
      </div>
    </CardGlass>
  );
}

function TransactionRow({
  tx,
}: {
  tx: (typeof transactions)[number];
}) {
  return (
    <CardGlass
      className={cn(
        "px-4 py-3",
        tx.status === "blocked" && "bg-red-400/5",
      )}
    >
      <div className="flex items-center gap-3">
        <span className="font-body font-normal text-xs text-zinc-400 w-16 shrink-0">
          {tx.time}
        </span>
        <span className="font-body font-normal text-sm w-24 shrink-0 truncate">
          {tx.operator}
        </span>
        <ActionBadge action={tx.action} />
        <span className="font-body font-normal text-sm text-zinc-400 w-24 shrink-0 truncate">
          {tx.protocol}
        </span>
        <ChainBadge chain={tx.chain} />
        <span className="font-body font-normal text-sm flex-1 truncate">
          {tx.assets}
        </span>
        <span
          className={cn(
            "font-display font-light text-xs tracking-wider uppercase shrink-0",
            STATUS_COLORS[tx.status] ?? "text-zinc-500",
          )}
        >
          {tx.status}
        </span>
      </div>
    </CardGlass>
  );
}

function PolicyEngineDashboard() {
  return (
    <PolicyEngineLayout>
      <div className="grid grid-cols-12 gap-6 p-6">
        {/* Left Column — Account Selector */}
        <div className="col-span-3 flex flex-col gap-3">
          <SectionLabel>ACCOUNTS</SectionLabel>
          {accounts.map((account) => (
            <AccountCard key={account.address} account={account} />
          ))}
          <button className="border border-zinc-700 rounded-lg text-sm font-display font-light tracking-wider text-zinc-400 hover:border-zinc-500 hover:text-[#F0F0F3] p-3 w-full">
            + Create Account
          </button>
        </div>

        {/* Center Column — Activity Feed + Policy Health */}
        <div className="col-span-6 flex flex-col gap-4">
          <SectionLabel>RECENT ACTIVITY</SectionLabel>
          <div className="flex flex-col gap-2">
            {transactions.map((tx, i) => (
              <TransactionRow key={i} tx={tx} />
            ))}
          </div>

          <GradientDivider className="my-2" />

          <SectionLabel>POLICY HEALTH</SectionLabel>
          <div className="grid grid-cols-5 gap-3">
            {metrics.map((metric) => (
              <CardGlass key={metric.label} className="p-3">
                <SectionLabel className="text-xs">{metric.label}</SectionLabel>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-display font-light text-2xl">
                    {metric.value}
                  </span>
                  {metric.indicator && <StatusDot variant={metric.indicator} />}
                </div>
              </CardGlass>
            ))}
          </div>
        </div>

        {/* Right Column — Alerts & Quick Actions */}
        <div className="col-span-3 flex flex-col gap-3">
          <SectionLabel>ALERTS</SectionLabel>
          {alerts.map((alert) => (
            <CardGlass
              key={alert.title}
              className={cn("p-3", ALERT_BORDER_COLORS[alert.type])}
            >
              <p className="font-display font-light text-sm">{alert.title}</p>
              <p className="font-body font-normal text-xs text-zinc-400 mt-1">
                {alert.desc}
              </p>
            </CardGlass>
          ))}

          <GradientDivider className="my-2" />

          <SectionLabel>QUICK ACTIONS</SectionLabel>
          <div className="flex flex-col gap-2">
            <button className="w-full py-2.5 px-4 rounded-lg border border-red-500/40 text-red-400 hover:border-red-400 hover:bg-red-400/5 text-sm font-display font-light tracking-wider">
              Pause All Activity
            </button>
            <button className="w-full py-2.5 px-4 rounded-lg border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-[#F0F0F3] text-sm font-display font-light tracking-wider">
              Update Policy
            </button>
            <button className="w-full py-2.5 px-4 rounded-lg border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-[#F0F0F3] text-sm font-display font-light tracking-wider">
              Add Operator
            </button>
          </div>
        </div>
      </div>
    </PolicyEngineLayout>
  );
}

export default PolicyEngineDashboard;
