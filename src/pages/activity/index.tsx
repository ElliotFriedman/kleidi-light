import React from "react";
import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  StatusDot,
  SectionLabel,
  CardGlass,
  PolicyToggle,
  PolicyCheckbox,
  ActionBadge,
  ChainBadge,
} from "@/components/PolicyEngine/shared";
import { cn } from "@/lib/utils";

const STATUS_COLORS: Record<string, string> = {
  executed: "text-emerald-600",
  queued: "text-amber-600",
  blocked: "text-red-600",
  cancelled: "text-gray-400",
};

const filters = [
  { label: "Account", value: "Trading", active: true },
  { label: "Operator", value: "All", active: false },
  { label: "Chain", value: "All", active: false },
  { label: "Status", value: "All", active: false },
  { label: "Protocol", value: "All", active: false },
  { label: "Action", value: "All", active: false },
  { label: "Time", value: "Last 7 days", active: false },
];

const transactions = [
  {
    time: "Feb 20, 14:32",
    operator: "trader-1.eth",
    chain: "ETH",
    protocol: "Uniswap v3",
    action: "SWAP",
    assets: "50,000 USDC → 24.8 WETH",
    value: "$50,000",
    status: "executed",
  },
  {
    time: "Feb 20, 14:18",
    operator: "yield-bot",
    chain: "ETH",
    protocol: "Morpho Blue",
    action: "SUPPLY",
    assets: "200,000 USDC",
    value: "$200,000",
    status: "executed",
  },
  {
    time: "Feb 20, 13:45",
    operator: "trader-1.eth",
    chain: "ARB",
    protocol: "Aave v3",
    action: "BORROW",
    assets: "100,000 USDC",
    value: "$100,000",
    status: "queued",
    countdown: "23h 12m",
  },
  {
    time: "Feb 20, 12:30",
    operator: "trader-1.eth",
    chain: "ETH",
    protocol: "—",
    action: "TRANSFER",
    assets: "75,000 USDC → 0x3a1f...",
    value: "$75,000",
    status: "blocked",
  },
  {
    time: "Feb 20, 09:15",
    operator: "yield-bot",
    chain: "BASE",
    protocol: "Aave v3",
    action: "WITHDRAW",
    assets: "150,000 USDC",
    value: "$150,000",
    status: "executed",
  },
  {
    time: "Feb 19, 22:00",
    operator: "trader-1.eth",
    chain: "ETH",
    protocol: "Uniswap v3",
    action: "APPROVE",
    assets: "WETH (unlimited)",
    value: "—",
    status: "executed",
  },
  {
    time: "Feb 19, 18:30",
    operator: "yield-bot",
    chain: "ETH",
    protocol: "Morpho Blue",
    action: "SUPPLY",
    assets: "100,000 USDC",
    value: "$100,000",
    status: "executed",
  },
  {
    time: "Feb 19, 15:00",
    operator: "trader-1.eth",
    chain: "ARB",
    protocol: "Aave v3",
    action: "SUPPLY",
    assets: "250,000 USDC",
    value: "$250,000",
    status: "executed",
  },
  {
    time: "Feb 19, 12:00",
    operator: "trader-1.eth",
    chain: "ETH",
    protocol: "1inch",
    action: "SWAP",
    assets: "30,000 USDC → 14.9 WETH",
    value: "$30,000",
    status: "executed",
  },
  {
    time: "Feb 18, 20:00",
    operator: "trader-1.eth",
    chain: "ETH",
    protocol: "—",
    action: "TRANSFER",
    assets: "50,000 USDC → 0x9f2b...",
    value: "$50,000",
    status: "cancelled",
  },
];

const violations = [
  {
    title: "Transfer limit exceeded",
    description:
      "trader-1.eth attempted to transfer 75,000 USDC — exceeds 50,000 limit",
    time: "Feb 20 at 12:30 UTC",
  },
  {
    title: "Approval target not whitelisted",
    description:
      "trader-1.eth attempted to approve WETH spending for 0xdead...beef — contract not in whitelist",
    time: "Feb 18 at 09:15 UTC",
  },
];

const notificationChannels = [
  { type: "Email", target: "manager@fund.com", enabled: true },
  { type: "Telegram", target: "@manager_bot", enabled: true },
  { type: "Webhook", target: "https://...", enabled: false },
];

const alertTriggers = [
  { label: "Any policy violation (blocked transaction)", checked: true },
  { label: "Guardian pause activated", checked: true },
  { label: "Operator session expiring in 1 hour", checked: true },
  { label: "Large transaction queued (above 50,000 USD)", checked: true },
  { label: "New operator added", checked: true },
  { label: "Policy update pending", checked: true },
  { label: "Every executed transaction (high volume)", checked: false },
  {
    label: "Account value change exceeding 10% in 1 hour",
    checked: true,
  },
];

const TABLE_HEADERS = [
  "Time",
  "Operator",
  "Chain",
  "Protocol",
  "Action",
  "Assets",
  "Value",
  "Status",
];

function BlockedDetailTrace() {
  return (
    <div className="bg-red-50 rounded-lg p-4 mx-4 mb-4">
      <p className="font-body font-light text-xs text-gray-700 mb-2">
        <span className="font-display font-light tracking-wider uppercase text-[10px] text-red-600">
          Policy Evaluation Trace
        </span>
      </p>
      <div className="font-body text-xs space-y-0.5">
        <div className="flex gap-2">
          <span className="text-gray-400">├──</span>
          <span className="text-gray-600">Contract whitelist:</span>
          <span className="text-emerald-600">PASS ✓</span>
        </div>
        <div className="flex gap-2">
          <span className="text-gray-400">├──</span>
          <span className="text-gray-600">Token list:</span>
          <span className="text-emerald-600">PASS ✓</span>
        </div>
        <div className="flex gap-2">
          <span className="text-gray-400">├──</span>
          <span className="text-gray-600">Value limit:</span>
          <span className="text-red-600">
            FAIL ✗ — Transfer value 75,000 exceeds single transfer limit of
            50,000
          </span>
        </div>
        <div className="flex gap-2">
          <span className="text-gray-400">├──</span>
          <span className="text-gray-600">Rate limit:</span>
          <span className="text-emerald-600">
            PASS ✓{" "}
            <span className="text-gray-400">
              (skipped — previous check failed)
            </span>
          </span>
        </div>
        <div className="flex gap-2">
          <span className="text-gray-400">└──</span>
          <span className="text-gray-600">Destination whitelist:</span>
          <span className="text-emerald-600">PASS ✓</span>
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-red-200 font-body text-xs space-y-1">
        <p className="text-gray-600">
          <span className="text-gray-400">Blocked by:</span> Transfer Rules →
          Single Transaction Limit
        </p>
        <p className="text-gray-600">
          <span className="text-gray-400">Operator:</span> trader-1.eth
        </p>
        <p className="text-gray-600">
          <span className="text-gray-400">Target:</span> 0x3a1f...9c2 (Fund
          Treasury)
        </p>
      </div>
    </div>
  );
}

function ActivityPage() {
  return (
    <PolicyEngineLayout>
      <div className="p-6 space-y-6">
        {/* Header */}
        <div>
          <SectionLabel>ACTIVITY</SectionLabel>
          <h2 className="font-display font-light text-2xl tracking-wider mt-1">
            Transaction Feed &amp; Monitoring
          </h2>
        </div>

        {/* Filter Bar */}
        <CardGlass className="p-4">
          <div className="flex items-center gap-2 flex-wrap">
            {filters.map((filter) => (
              <span
                key={filter.label}
                className={cn(
                  "border rounded-full px-3 py-1 text-xs font-display font-light tracking-wider",
                  filter.active
                    ? "bg-gray-100 border-gray-300 text-gray-700"
                    : "border-gray-200 text-gray-500",
                )}
              >
                {filter.label}: {filter.value}
              </span>
            ))}
          </div>
        </CardGlass>

        {/* Section 1 — Transaction Feed */}
        <div>
          <SectionLabel>TRANSACTION FEED</SectionLabel>
          <CardGlass className="mt-3 overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  {TABLE_HEADERS.map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 text-left font-display font-light text-xs tracking-wider text-gray-400 uppercase"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {transactions.map((tx, i) => (
                  <React.Fragment key={i}>
                    <tr
                      className={cn(
                        "border-b border-gray-50 hover:bg-gray-50/50 transition-colors",
                        tx.status === "blocked" && "bg-red-50/50",
                      )}
                    >
                      <td className="px-4 py-3 font-body font-light text-xs text-gray-500 whitespace-nowrap">
                        {tx.time}
                      </td>
                      <td className="px-4 py-3 font-body font-light text-sm truncate max-w-[120px]">
                        {tx.operator}
                      </td>
                      <td className="px-4 py-3">
                        <ChainBadge chain={tx.chain} />
                      </td>
                      <td className="px-4 py-3 font-body font-light text-sm text-gray-500">
                        {tx.protocol}
                      </td>
                      <td className="px-4 py-3">
                        <ActionBadge action={tx.action} />
                      </td>
                      <td className="px-4 py-3 font-body font-light text-sm">
                        {tx.assets}
                      </td>
                      <td className="px-4 py-3 font-body font-light text-sm text-gray-600">
                        {tx.value}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          <span
                            className={cn(
                              "font-display font-light text-xs tracking-wider uppercase",
                              STATUS_COLORS[tx.status] ?? "text-gray-400",
                            )}
                          >
                            {tx.status}
                          </span>
                          {tx.countdown && (
                            <span className="font-body text-xs text-amber-500">
                              {tx.countdown}
                            </span>
                          )}
                        </div>
                      </td>
                    </tr>
                    {tx.status === "blocked" && (
                      <tr>
                        <td colSpan={8} className="pt-0 pb-4">
                          <BlockedDetailTrace />
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </CardGlass>
        </div>

        {/* Section 2 — Policy Violations */}
        <GradientDivider />

        <div>
          <SectionLabel>POLICY VIOLATIONS</SectionLabel>
          <div className="grid grid-cols-12 gap-4 mt-3">
            {/* Left — Violation list */}
            <div className="col-span-8 space-y-3">
              {violations.map((v, i) => (
                <CardGlass
                  key={i}
                  className="p-4 border-l-2 border-l-red-400"
                >
                  <p className="font-display font-light text-sm">
                    {v.title}
                  </p>
                  <p className="font-body font-light text-xs text-gray-500 mt-1">
                    {v.description}
                  </p>
                  <p className="font-body font-light text-xs text-gray-400 mt-2">
                    {v.time}
                  </p>
                </CardGlass>
              ))}
            </div>

            {/* Right — Pattern Analysis */}
            <div className="col-span-4">
              <CardGlass className="p-4 bg-amber-50/50 border border-amber-200">
                <p className="font-display font-light text-sm text-amber-700 mb-2">
                  Pattern Detected
                </p>
                <p className="font-body font-light text-xs text-gray-600">
                  trader-1.eth has attempted 3 blocked transactions in the last
                  48 hours
                </p>
                <p className="font-body font-light text-xs text-gray-500 mt-2">
                  Recommendation: Review operator permissions or adjust transfer
                  limits
                </p>
              </CardGlass>
            </div>
          </div>
        </div>

        {/* Section 3 — Alert Configuration */}
        <GradientDivider />

        <div>
          <SectionLabel>NOTIFICATION CHANNELS</SectionLabel>
          <div className="grid grid-cols-3 gap-4 mt-3">
            {notificationChannels.map((channel) => (
              <CardGlass key={channel.type} className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-display font-light text-sm">
                    {channel.type}
                  </span>
                  <PolicyToggle checked={channel.enabled} />
                </div>
                <p className="font-body font-light text-xs text-gray-500">
                  {channel.target}
                </p>
                <div className="flex items-center gap-1.5 mt-2">
                  {channel.enabled ? (
                    <StatusDot variant="success" />
                  ) : (
                    <div className="w-2 h-2 rounded-full bg-gray-300" />
                  )}
                  <span className="font-body font-light text-xs text-gray-400">
                    {channel.enabled ? "Enabled" : "Disabled"}
                  </span>
                </div>
              </CardGlass>
            ))}
          </div>
        </div>

        <div>
          <SectionLabel>ALERT TRIGGERS</SectionLabel>
          <div className="grid grid-cols-2 gap-3 mt-3">
            {alertTriggers.map((trigger) => (
              <div key={trigger.label} className="flex items-center gap-2.5">
                <PolicyCheckbox checked={trigger.checked} />
                <span className="font-body font-light text-sm text-gray-600">
                  {trigger.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PolicyEngineLayout>
  );
}

export default ActivityPage;
