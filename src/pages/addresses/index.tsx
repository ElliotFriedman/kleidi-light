import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  NumberedCircle,
  SectionLabel,
  CardGlass,
  PolicyInput,
  PolicyCheckbox,
  ChainBadge,
} from "@/components/PolicyEngine/shared";

const verifiedAddresses = [
  {
    label: "Aave v3 Pool",
    address: "0x8787...2a1",
    type: "Contract" as const,
    chains: ["ETH", "ARB", "BASE"],
    added: "2026-01-15",
    verification: "Kleidi Registry" as const,
    source: "Auto",
  },
  {
    label: "Fund Treasury",
    address: "0x3a1f...9c2",
    type: "EOA" as const,
    chains: ["All"],
    added: "2026-02-01",
    verification: "Owner verified" as const,
    source: "Manual",
  },
  {
    label: "Morpho Blue",
    address: "0x331f...8c3",
    type: "Contract" as const,
    chains: ["ETH", "BASE"],
    added: "2026-01-15",
    verification: "Kleidi Registry" as const,
    source: "Auto",
  },
  {
    label: "Personal Wallet",
    address: "0x9f2b...4e7",
    type: "EOA" as const,
    chains: ["All"],
    added: "2026-02-10",
    verification: "Owner verified" as const,
    source: "Manual",
  },
];

const verificationTiers = [
  {
    title: "Kleidi Registry",
    level: "Highest",
    dotColor: "bg-emerald-500",
    description: "Address matches Kleidi's curated, audited registry",
    trust: "Highest trust",
    trustColor: "text-emerald-400",
  },
  {
    title: "Etherscan Verified",
    level: "High",
    dotColor: "bg-blue-500",
    description: "Contract source is verified on Etherscan",
    trust: "High trust",
    trustColor: "text-blue-400",
  },
  {
    title: "Owner Verified",
    level: "Medium",
    dotColor: "bg-zinc-400",
    description: "Owner has manually confirmed this address",
    trust: "Medium trust",
    trustColor: "text-zinc-500",
  },
  {
    title: "Unverified",
    level: "Low",
    dotColor: "bg-amber-500",
    description: "Address added but not yet verified",
    trust: "Restricted by default",
    trustColor: "text-amber-400",
  },
];

const protocols = [
  {
    name: "Aave v3",
    category: "Lending Protocol",
    contracts: "Pool, Router, Oracle | 3 contracts",
    chains: ["ETH", "ARB", "BASE", "OP"],
  },
  {
    name: "Morpho Blue",
    category: "Lending Protocol",
    contracts: "Blue, MetaMorpho | 2 contracts",
    chains: ["ETH", "BASE"],
  },
  {
    name: "Uniswap v3",
    category: "DEX",
    contracts: "SwapRouter02, Factory, Quoter | 3 contracts",
    chains: ["ETH", "ARB", "BASE", "OP"],
  },
  {
    name: "1inch",
    category: "Aggregator",
    contracts: "AggregationRouterV5 | 1 contract",
    chains: ["ETH", "ARB"],
  },
];

const delayOptions = ["0h", "24h", "48h", "72h"];

function VerificationBadge({
  verification,
}: {
  verification: "Kleidi Registry" | "Owner verified";
}) {
  const isKleidi = verification === "Kleidi Registry";
  return (
    <span
      className={
        isKleidi
          ? "inline-flex items-center gap-1 bg-emerald-400/10 text-emerald-400 border border-emerald-400/20 rounded-full px-2 py-0.5 text-xs"
          : "inline-flex items-center gap-1 bg-zinc-700/50 text-zinc-400 border border-zinc-700 rounded-full px-2 py-0.5 text-xs"
      }
    >
      {isKleidi && (
        <svg
          width="10"
          height="10"
          viewBox="0 0 16 16"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M8 1L10 3H13V6L15 8L13 10V13H10L8 15L6 13H3V10L1 8L3 6V3H6L8 1Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <path
            d="M6 8L7.5 9.5L10.5 6.5"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      &#10003; {verification}
    </span>
  );
}

function TypeBadge({ type }: { type: "Contract" | "EOA" }) {
  return (
    <span
      className={
        type === "Contract"
          ? "inline-flex items-center bg-blue-400/10 text-blue-400 border border-blue-400/20 rounded px-2 py-0.5 text-xs"
          : "inline-flex items-center bg-zinc-700/50 text-zinc-400 border border-zinc-700 rounded px-2 py-0.5 text-xs"
      }
    >
      {type}
    </span>
  );
}

function AddressesPage() {
  return (
    <PolicyEngineLayout>
      <div className="p-6 space-y-8">
        {/* Header */}
        <div>
          <SectionLabel>ADDRESS BOOK</SectionLabel>
          <h2 className="font-display font-light text-2xl tracking-wider mt-2">
            Verified Addresses
          </h2>
          <p className="font-body font-normal text-zinc-500 mt-1">
            Verified address registry — the source of truth for transfer
            destinations and contract interactions.
          </p>
        </div>

        {/* Section 1 — Verified Addresses Table */}
        <CardGlass className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#1e1e22]">
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Label
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Address
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Type
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Chains
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Added
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Verified
                </th>
                <th className="text-left px-4 py-3 font-display font-light text-sm text-zinc-500">
                  Source
                </th>
              </tr>
            </thead>
            <tbody>
              {verifiedAddresses.map((addr) => (
                <tr
                  key={addr.address}
                  className="border-b border-[#1e1e22] hover:bg-zinc-900 transition-colors"
                >
                  <td className="px-4 py-3 font-body font-normal text-sm">
                    {addr.label}
                  </td>
                  <td className="px-4 py-3 font-body font-normal text-sm text-zinc-500 font-mono">
                    {addr.address}
                  </td>
                  <td className="px-4 py-3">
                    <TypeBadge type={addr.type} />
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      {addr.chains[0] === "All" ? (
                        <span className="font-body font-normal text-xs text-zinc-500">
                          All chains
                        </span>
                      ) : (
                        addr.chains.map((chain) => (
                          <ChainBadge key={chain} chain={chain} />
                        ))
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 font-body font-normal text-sm text-zinc-500">
                    {addr.added}
                  </td>
                  <td className="px-4 py-3">
                    <VerificationBadge verification={addr.verification} />
                  </td>
                  <td className="px-4 py-3 font-body font-normal text-sm text-zinc-500">
                    {addr.source}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardGlass>

        {/* Section 2 — Verification Tiers */}
        <GradientDivider />

        <div>
          <SectionLabel>VERIFICATION TIERS</SectionLabel>
          <div className="grid grid-cols-4 gap-4 mt-4">
            {verificationTiers.map((tier) => (
              <CardGlass key={tier.title} className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-2 h-2 rounded-full ${tier.dotColor}`} />
                  <span className="font-display font-light text-sm">
                    {tier.title}
                  </span>
                </div>
                <p className="font-body font-normal text-xs text-zinc-500 mb-3">
                  {tier.description}
                </p>
                <span
                  className={`font-body font-normal text-xs ${tier.trustColor}`}
                >
                  {tier.trust}
                </span>
              </CardGlass>
            ))}
          </div>
        </div>

        {/* Section 3 — Add Address */}
        <GradientDivider />

        <div>
          <SectionLabel>ADD ADDRESS</SectionLabel>
          <div className="grid grid-cols-2 gap-6 mt-4">
            {/* Add Contract */}
            <CardGlass className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <NumberedCircle number={1} />
                <span className="font-display font-light text-base">
                  Contract Address
                </span>
              </div>
              <PolicyInput placeholder="Search by name, address, or protocol..." />
              <p className="font-body font-normal text-xs text-zinc-500 mt-2">
                Auto-resolves protocol name, ABI, deployment chains, and
                verification status
              </p>
              <p className="font-body font-normal text-xs text-zinc-600 mt-1">
                Cross-references against known addresses from protocol
                documentation
              </p>
            </CardGlass>

            {/* Add EOA */}
            <CardGlass className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <NumberedCircle number={2} />
                <span className="font-display font-light text-base">
                  External Account
                </span>
              </div>
              <div className="space-y-3">
                <PolicyInput placeholder="0x... or ENS name" />
                <PolicyInput placeholder="Label (e.g., Fund Treasury)" />
                <div className="flex items-center gap-2">
                  <PolicyCheckbox checked={false} />
                  <span className="font-body font-normal text-sm text-zinc-400">
                    Verify via micro-transaction
                  </span>
                </div>
                <div>
                  <span className="font-body font-normal text-xs text-zinc-500">
                    Activation delay: 48 hours
                  </span>
                  <div className="flex items-center gap-2 mt-2">
                    {delayOptions.map((opt) => (
                      <button
                        key={opt}
                        className={`px-3 py-1.5 rounded text-xs font-display font-light transition-colors ${
                          opt === "48h"
                            ? "border-2 border-[#F0F0F3] text-[#F0F0F3]"
                            : "border border-zinc-700 text-zinc-500 hover:border-zinc-600"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </CardGlass>
          </div>
        </div>

        {/* Section 4 — Contract Registry Browser */}
        <GradientDivider />

        <div>
          <SectionLabel>CONTRACT REGISTRY</SectionLabel>
          <p className="font-body font-normal text-zinc-500 text-sm mt-1 mb-4">
            Searchable directory of verified protocol contracts across all
            supported chains.
          </p>
          <PolicyInput placeholder="Search protocols..." />

          <div className="grid grid-cols-2 gap-4 mt-4">
            {protocols.map((protocol) => (
              <CardGlass key={protocol.name} className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-display font-light text-sm">
                    {protocol.name}
                  </span>
                  <span className="font-body font-normal text-xs text-zinc-500">
                    {protocol.category}
                  </span>
                </div>
                <p className="font-body font-normal text-xs text-zinc-500 mb-3">
                  {protocol.contracts}
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {protocol.chains.map((chain) => (
                    <ChainBadge key={chain} chain={chain} />
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body font-normal text-xs text-emerald-400">
                    Audited &#10003;
                  </span>
                  <button className="px-3 py-1.5 rounded border border-zinc-700 text-xs font-display font-light tracking-wider text-zinc-400 hover:border-zinc-500 hover:bg-zinc-900 transition-colors">
                    Add to Whitelist
                  </button>
                </div>
              </CardGlass>
            ))}
          </div>
        </div>
      </div>
    </PolicyEngineLayout>
  );
}

export default AddressesPage;
