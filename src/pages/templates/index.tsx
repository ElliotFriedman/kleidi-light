import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  NumberedCircle,
  SectionLabel,
  CardGlass,
  ChainBadge,
} from "@/components/PolicyEngine/shared";

interface TemplateCard {
  number: number;
  title: string;
  subtitle: string;
  details: { label: string; value: string }[];
  chains: string[];
  note?: string;
}

const templates: TemplateCard[] = [
  {
    number: 1,
    title: "Conservative Yield",
    subtitle: "For passive yield strategies on blue-chip protocols.",
    details: [
      { label: "Protocols", value: "Aave v3, Morpho, Compound v3" },
      { label: "Actions", value: "Supply and withdraw only" },
      {
        label: "Restrictions",
        value: "No swaps. No borrows. Whitelisted addresses only.",
      },
      { label: "Daily limit", value: "$100,000" },
      { label: "Rate limit", value: "10 tx/day" },
    ],
    chains: ["ETH", "ARB", "BASE"],
  },
  {
    number: 2,
    title: "Active Trading",
    subtitle: "For operators executing swaps across DEXs.",
    details: [
      { label: "Protocols", value: "Uniswap v3, 1inch, Curve" },
      { label: "Actions", value: "Full swap access" },
      { label: "Max slippage", value: "5%" },
      { label: "Token scope", value: "Whitelisted tokens only" },
      { label: "Hourly limit", value: "$500,000" },
      { label: "Rate limit", value: "20 tx/hour" },
    ],
    chains: ["ETH", "ARB", "BASE", "OP"],
  },
  {
    number: 3,
    title: "Treasury Management",
    subtitle: "For protocol treasuries with multiple signers.",
    details: [
      { label: "Actions", value: "Transfer-only" },
      { label: "Destinations", value: "Whitelisted only" },
      { label: "Single transfer max", value: "$50,000" },
      { label: "Daily max", value: "$200,000" },
      { label: "Timelock", value: "All transfers queued with 24h delay" },
    ],
    chains: ["ETH"],
  },
  {
    number: 4,
    title: "Perp Trading",
    subtitle: "For perpetual DEX operators (Hyperliquid, Lighter).",
    details: [
      { label: "Protocols", value: "Hyperliquid, Lighter" },
      { label: "Agent key scoping", value: "Enabled" },
      { label: "Max leverage", value: "10x" },
      { label: "Max position size", value: "$200,000 notional" },
      { label: "Session", value: "Auto-revoke after 30 days" },
    ],
    chains: ["ARB"],
  },
];

function TemplatesPage() {
  return (
    <PolicyEngineLayout>
      <div className="p-8">
        <SectionLabel>TEMPLATES</SectionLabel>
        <h2 className="font-display font-light text-2xl tracking-wider mt-2">
          Policy Templates
        </h2>
        <p className="font-body font-normal text-zinc-500 mt-2">
          Pre-built policy configurations for common use cases. Each template is
          one-click to apply, then fully customizable.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
          {templates.map((template) => (
            <CardGlass key={template.number} className="p-6 flex flex-col">
              <NumberedCircle number={template.number} />
              <h3 className="font-display font-light text-xl tracking-wider mt-3">
                {template.title}
              </h3>
              <p className="font-body font-normal text-zinc-500 text-sm mt-1">
                {template.subtitle}
              </p>

              <GradientDivider className="my-4" />

              <div className="space-y-2 font-body font-normal text-sm text-zinc-400">
                {template.details.map((detail) => (
                  <div key={detail.label}>
                    <span className="text-zinc-500">{detail.label}:</span>{" "}
                    {detail.value}
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-4">
                {template.chains.map((chain) => (
                  <ChainBadge key={chain} chain={chain} />
                ))}
              </div>

              {template.note && (
                <div className="mt-4 border-l-2 border-amber-400/40 pl-3 py-1">
                  <p className="font-body font-normal text-xs text-amber-400">
                    {template.note}
                  </p>
                </div>
              )}

              <button
                type="button"
                className="mt-4 w-full py-2.5 border border-zinc-700 rounded-lg text-sm font-display font-light tracking-wider text-zinc-300 hover:border-zinc-500 hover:text-[#F0F0F3] hover:bg-zinc-800 transition-colors"
              >
                Apply Template
              </button>
            </CardGlass>
          ))}
        </div>

        <GradientDivider className="my-8" />

        <div className="text-center">
          <p className="font-body font-normal text-sm text-zinc-500">
            Need a custom template? Start with any template above and customize
            every parameter in the Policy Builder.
          </p>
          <button
            type="button"
            className="mt-3 font-display font-light text-sm tracking-wider text-zinc-400 hover:text-[#F0F0F3] transition-colors"
          >
            Go to Policy Builder &rarr;
          </button>
        </div>
      </div>
    </PolicyEngineLayout>
  );
}

export default TemplatesPage;
