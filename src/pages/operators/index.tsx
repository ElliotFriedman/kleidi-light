import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  NumberedCircle,
  StatusDot,
  SectionLabel,
  CardGlass,
  PolicyInput,
  ActionBadge,
  ChainBadge,
} from "@/components/PolicyEngine/shared";
import { cn } from "@/lib/utils";

const operators = [
  {
    name: "trader-1.eth",
    role: "Trader",
    access: "Full policy",
    chains: ["ETH", "ARB", "BASE"],
    lastActive: "2m ago",
    session: "6h remaining",
    status: "Active",
  },
  {
    name: "yield-bot",
    role: "Bot",
    access: "Restricted",
    chains: ["ETH", "BASE"],
    lastActive: "14m ago",
    session: "Persistent",
    status: "Active",
  },
  {
    name: "alex@fund.com",
    role: "Analyst",
    access: "View only",
    chains: [],
    lastActive: "3d ago",
    session: "Expired",
    status: "Inactive",
  },
];

const TABLE_HEADERS = [
  "Operator",
  "Role",
  "Access Level",
  "Chains",
  "Last Active",
  "Session",
  "Status",
];

const WIZARD_STEPS = [
  {
    title: "Operator Identity",
    subtitle: "Address, label, and role assignment",
  },
  {
    title: "Permission Scope",
    subtitle: "Apply account policy or custom restrictions",
  },
  {
    title: "Session Configuration",
    subtitle: "Duration, auto-revoke, re-authentication",
  },
  {
    title: "Review & Sign",
    subtitle: "Full summary and owner signature",
  },
];

const ROLES = ["Trader", "Bot", "Analyst", "Custom"];

const recentActivity = [
  {
    time: "2m ago",
    action: "SWAP",
    detail: "50,000 USDC → 24.8 WETH",
    protocol: "Uniswap v3",
    status: "executed",
  },
  {
    time: "45m ago",
    action: "SUPPLY",
    detail: "200,000 USDC",
    protocol: "Aave v3",
    status: "executed",
  },
  {
    time: "2h ago",
    action: "TRANSFER",
    detail: "75,000 USDC → 0x3a1f...",
    protocol: "—",
    status: "blocked",
  },
  {
    time: "5h ago",
    action: "BORROW",
    detail: "100,000 USDC",
    protocol: "Aave v3",
    status: "executed",
  },
];

const STATUS_COLORS: Record<string, string> = {
  executed: "text-emerald-400",
  blocked: "text-red-400",
};

function OperatorsPage() {
  return (
    <PolicyEngineLayout>
      <div className="p-6 space-y-8">
        {/* Section 1 — Operator List */}
        <div className="space-y-4">
          <SectionLabel>OPERATORS</SectionLabel>
          <h2 className="font-display font-light text-2xl tracking-wider">
            Operator Management
          </h2>
          <p className="font-body font-normal text-zinc-400 text-sm">
            Add, configure, and monitor operators authorized to execute
            transactions within policy boundaries.
          </p>

          <CardGlass className="overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#1e1e22]">
                  {TABLE_HEADERS.map((header) => (
                    <th
                      key={header}
                      className="text-left px-4 py-3 font-display font-light text-sm tracking-wider text-zinc-400 uppercase"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {operators.map((op, i) => (
                  <tr
                    key={op.name}
                    className={cn(
                      i < operators.length - 1 && "border-b border-[#1e1e22]",
                    )}
                  >
                    <td className="px-4 py-3 font-body font-normal text-sm text-zinc-300">
                      {op.name}
                    </td>
                    <td className="px-4 py-3 font-body font-normal text-sm text-zinc-300">
                      {op.role}
                    </td>
                    <td className="px-4 py-3 font-body font-normal text-sm text-zinc-300">
                      {op.access}
                    </td>
                    <td className="px-4 py-3">
                      {op.chains.length > 0 ? (
                        <div className="flex items-center gap-1">
                          {op.chains.map((chain) => (
                            <ChainBadge key={chain} chain={chain} />
                          ))}
                        </div>
                      ) : (
                        <span className="font-body font-normal text-sm text-zinc-400">
                          —
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 font-body font-normal text-sm text-zinc-300">
                      {op.lastActive}
                    </td>
                    <td className="px-4 py-3 font-body font-normal text-sm text-zinc-300">
                      {op.session}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        {op.status === "Active" && (
                          <StatusDot variant="success" />
                        )}
                        <span
                          className={cn(
                            "font-body font-normal text-sm",
                            op.status === "Active"
                              ? "text-emerald-400"
                              : "text-zinc-400",
                          )}
                        >
                          {op.status}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardGlass>
        </div>

        {/* Section 2 — Add Operator Wizard */}
        <GradientDivider />

        <div className="space-y-4">
          <SectionLabel>ADD OPERATOR</SectionLabel>

          {/* Step indicators */}
          <div className="flex items-center gap-0">
            {WIZARD_STEPS.map((step, i) => (
              <div key={step.title} className="flex items-center">
                <NumberedCircle
                  number={i + 1}
                  className={cn(
                    i === 0 &&
                      "border-[#F0F0F3] bg-[#F0F0F3] text-[#0a0a0b] [&>span]:text-[#0a0a0b]",
                  )}
                />
                {i < WIZARD_STEPS.length - 1 && (
                  <div className="w-16 h-px bg-zinc-800" />
                )}
              </div>
            ))}
          </div>

          {/* Step 1 — Expanded */}
          <CardGlass className="p-6 space-y-5">
            <h3 className="font-display font-light text-lg tracking-wider">
              Operator Identity
            </h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="font-body font-normal text-sm text-zinc-400">
                  Address or ENS
                </label>
                <PolicyInput placeholder="0x... or name.eth" readOnly />
              </div>

              <div className="space-y-1.5">
                <label className="font-body font-normal text-sm text-zinc-400">
                  Label
                </label>
                <PolicyInput placeholder="Human-readable name" readOnly />
              </div>

              <div className="space-y-1.5">
                <label className="font-body font-normal text-sm text-zinc-400">
                  Role
                </label>
                <div className="flex items-center gap-2">
                  {ROLES.map((role) => (
                    <div
                      key={role}
                      className={cn(
                        "px-4 py-2 rounded-md border text-sm font-body font-normal cursor-default",
                        role === "Trader"
                          ? "border-[#F0F0F3] bg-[#1c1c20] text-[#F0F0F3]"
                          : "border-zinc-700 text-zinc-400",
                      )}
                    >
                      {role}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardGlass>

          {/* Steps 2-4 — Collapsed */}
          {WIZARD_STEPS.slice(1).map((step, i) => (
            <CardGlass key={step.title} className="px-6 py-4">
              <div className="flex items-center gap-3">
                <NumberedCircle number={i + 2} />
                <div>
                  <p className="font-display font-light text-sm tracking-wider">
                    {step.title}
                  </p>
                  <p className="font-body font-normal text-xs text-zinc-400">
                    {step.subtitle}
                  </p>
                </div>
              </div>
            </CardGlass>
          ))}
        </div>

        {/* Section 3 — Operator Detail */}
        <GradientDivider />

        <div className="space-y-4">
          <SectionLabel>OPERATOR DETAIL</SectionLabel>

          <div className="flex items-center gap-3">
            <h2 className="font-display font-light text-2xl tracking-wider">
              trader-1.eth
            </h2>
            <StatusDot variant="success" />
            <span className="font-body font-normal text-sm text-emerald-400">
              Active
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Left — Session & Permissions */}
            <CardGlass className="p-6 space-y-5">
              <div className="space-y-2">
                <p className="font-body font-normal text-sm text-zinc-400">
                  Current session
                </p>
                <p className="font-display font-light text-sm tracking-wider">
                  Active — 6h remaining
                </p>
                <div className="w-full h-1 bg-zinc-800 rounded">
                  <div className="w-1/4 h-full bg-[#F0F0F3] rounded" />
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-body font-normal text-sm text-zinc-400">
                  Permission summary
                </p>
                <ul className="space-y-1.5">
                  <li className="font-body font-normal text-sm text-zinc-300">
                    Interact with: Aave v3, Morpho, Uniswap v3
                  </li>
                  <li className="font-body font-normal text-sm text-zinc-300">
                    Allowed chains: Ethereum, Arbitrum, Base
                  </li>
                  <li className="font-body font-normal text-sm text-zinc-300">
                    Max single transaction: 100,000 USDC equivalent
                  </li>
                  <li className="font-body font-normal text-sm text-zinc-300">
                    Rate limit: 20 transactions/hour
                  </li>
                </ul>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button className="border border-red-500/40 text-red-400 hover:border-red-400 hover:bg-red-400/5 rounded-lg px-4 py-2 text-sm font-display font-light tracking-wider">
                  Revoke Access
                </button>
                <button className="border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-[#F0F0F3] rounded-lg px-4 py-2 text-sm font-display font-light tracking-wider">
                  Modify Permissions
                </button>
              </div>
            </CardGlass>

            {/* Right — Recent Activity */}
            <CardGlass className="p-6 space-y-4">
              <SectionLabel>RECENT ACTIVITY</SectionLabel>

              <div className="space-y-2">
                {recentActivity.map((tx, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center gap-3 py-2",
                      tx.status === "blocked" && "bg-red-400/5 rounded px-2 -mx-2",
                      i < recentActivity.length - 1 &&
                        tx.status !== "blocked" &&
                        "border-b border-[#1e1e22]",
                    )}
                  >
                    <span className="font-body font-normal text-xs text-zinc-400 w-14 shrink-0">
                      {tx.time}
                    </span>
                    <ActionBadge action={tx.action} />
                    <span className="font-body font-normal text-sm text-zinc-300 flex-1 truncate">
                      {tx.detail}
                    </span>
                    <span className="font-body font-normal text-xs text-zinc-400 shrink-0">
                      {tx.protocol}
                    </span>
                    <span
                      className={cn(
                        "font-display font-light text-xs tracking-wider uppercase shrink-0",
                        STATUS_COLORS[tx.status] ?? "text-zinc-400",
                      )}
                    >
                      {tx.status}
                    </span>
                  </div>
                ))}
              </div>

              <GradientDivider className="my-2" />

              <SectionLabel>POLICY VIOLATIONS</SectionLabel>

              <p className="font-body font-normal text-sm text-zinc-300">
                1 blocked transaction in last 24 hours
              </p>

              <div className="bg-red-400/5 border border-red-400/20 rounded p-3">
                <p className="font-body font-normal text-sm text-zinc-300">
                  Transfer to 0x3a1f...9c2 exceeded single transfer limit
                  (75,000 &gt; 50,000 threshold)
                </p>
              </div>
            </CardGlass>
          </div>
        </div>
      </div>
    </PolicyEngineLayout>
  );
}

export default OperatorsPage;
