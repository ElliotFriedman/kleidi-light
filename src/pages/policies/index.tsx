import { useState, useEffect } from "react";
import { PolicyEngineLayout } from "@/components/PolicyEngine/PolicyEngineLayout";
import {
  GradientDivider,
  NumberedCircle,
  StatusDot,
  SectionLabel,
  PolicyInput,
  PolicyToggle,
  PolicyCheckbox,
  ChainBadge,
} from "@/components/PolicyEngine/shared";

function useActiveCategory(count: number) {
  const [active, setActive] = useState(1);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const visibleSet = new Set<number>();

    for (let i = 1; i <= count; i++) {
      const el = document.getElementById(`category-${i}`);
      if (!el) continue;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            visibleSet.add(i);
          } else {
            visibleSet.delete(i);
          }
          if (visibleSet.size > 0) {
            setActive(Math.min(...visibleSet));
          }
        },
        { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
      );

      observer.observe(el);
      observers.push(observer);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, [count]);

  return active;
}

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { num: 1, label: "CONTRACT WHITELIST", complete: true },
  { num: 2, label: "TOKEN CONTROLS", complete: true },
  { num: 3, label: "TRANSFER RULES", complete: true },
  { num: 4, label: "PARAMETER CONSTRAINTS", complete: true },
  { num: 5, label: "RATE LIMITS", complete: true },
  { num: 6, label: "TIME RESTRICTIONS", complete: false },
  { num: 7, label: "EMERGENCY CONTROLS", complete: true },
];

/* ------------------------------------------------------------------ */
/*  Left Sidebar                                                       */
/* ------------------------------------------------------------------ */

function CategoryNav({ activeNum }: { activeNum: number }) {
  return (
    <div className="col-span-2 border-r border-zinc-800 bg-[#111113] py-6 sticky top-[3.5rem] h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="px-4 mb-4">
        <SectionLabel>Categories</SectionLabel>
      </div>
      <nav className="flex flex-col gap-1">
        {CATEGORIES.map((cat) => {
          const isActive = cat.num === activeNum;
          return (
            <a
              key={cat.num}
              href={`#category-${cat.num}`}
              className={`flex items-center gap-3 px-4 py-2.5 transition-colors ${
                isActive
                  ? "bg-[#1c1c20]"
                  : "hover:bg-zinc-900"
              }`}
            >
              <NumberedCircle
                number={cat.num}
                className={
                  isActive
                    ? "border-[#F0F0F3] bg-[#F0F0F3] text-[#0a0a0b] [&>span]:text-[#0a0a0b]"
                    : cat.complete
                      ? "border-zinc-500"
                      : ""
                }
              />
              <span
                className={`font-body text-xs tracking-wider ${
                  isActive
                    ? "font-normal text-[#F0F0F3]"
                    : "font-light text-zinc-300"
                }`}
              >
                {cat.label}
              </span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 01 — Contract Whitelist                                   */
/* ------------------------------------------------------------------ */

function ContractWhitelist() {
  return (
    <section id="category-1">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={1} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Contract Whitelist
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Define which smart contracts operators can interact with.
      </p>

      <div className="mb-4">
        <PolicyInput placeholder="Search by name, address, or protocol" />
      </div>

      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Protocol
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Contract
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Address
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Chains
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Functions
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          {/* Aave v3 row */}
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Aave v3
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Pool
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4 font-mono text-xs">
              0x87870...2a1
            </td>
            <td className="py-3 pr-4">
              <div className="flex gap-1">
                <ChainBadge chain="ETH" />
                <ChainBadge chain="ARB" />
                <ChainBadge chain="BASE" />
              </div>
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              4 of 12 allowed
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>

          {/* Aave v3 expanded detail */}
          <tr>
            <td colSpan={6} className="bg-[#141416] px-6 py-4">
              <SectionLabel className="text-xs mb-3 block">
                Aave V3 Pool — Function Access
              </SectionLabel>
              <div className="flex flex-col gap-2 mb-4">
                {[
                  {
                    fn: "supply(address asset, uint256 amount, address onBehalfOf, uint16 referralCode)",
                    on: true,
                  },
                  {
                    fn: "withdraw(address asset, uint256 amount, address to)",
                    on: true,
                  },
                  {
                    fn: "borrow(address asset, uint256 amount, uint256 interestRateMode, uint16 referralCode, address onBehalfOf)",
                    on: true,
                  },
                  {
                    fn: "repay(address asset, uint256 amount, uint256 interestRateMode, address onBehalfOf)",
                    on: true,
                  },
                  { fn: "flashLoan(...)", on: false },
                  { fn: "liquidationCall(...)", on: false },
                  {
                    fn: "setUserUseReserveAsCollateral(...)",
                    on: false,
                  },
                  { fn: "swapBorrowRateMode(...)", on: false },
                ].map((item) => (
                  <label
                    key={item.fn}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <PolicyCheckbox checked={item.on} />
                    <span className="font-mono text-xs text-zinc-500">
                      {item.fn}
                    </span>
                  </label>
                ))}
              </div>
              <SectionLabel className="text-xs mb-2 block">
                Parameter Constraints (per function)
              </SectionLabel>
              <div className="font-body text-xs text-zinc-400 space-y-1 pl-4">
                <p>
                  └── supply: max amount = 500,000 USDC equivalent per call
                </p>
                <p>
                  └── borrow: max amount = 200,000 USDC equivalent per call
                </p>
                <p>
                  └── withdraw: destination must be in address whitelist
                </p>
              </div>
            </td>
          </tr>

          {/* Morpho row */}
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Morpho
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Blue
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4 font-mono text-xs">
              0x331f...8c3
            </td>
            <td className="py-3 pr-4">
              <div className="flex gap-1">
                <ChainBadge chain="ETH" />
                <ChainBadge chain="BASE" />
              </div>
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              3 of 8 allowed
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>

          {/* Uniswap v3 row */}
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Uniswap v3
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              SwapRouter02
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4 font-mono text-xs">
              0x68b3...f2e
            </td>
            <td className="py-3 pr-4">
              <div className="flex gap-1">
                <ChainBadge chain="ETH" />
                <ChainBadge chain="ARB" />
              </div>
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              2 of 6 allowed
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 02 — Token Controls                                       */
/* ------------------------------------------------------------------ */

function TokenControls() {
  return (
    <section id="category-2">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={2} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Token Controls
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Define which tokens operators can interact with and set approval limits.
      </p>

      <table className="w-full text-sm mb-4">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Token
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Symbol
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Chains
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Max Approval
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Max Holding
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3 pr-4">
              Rate Limit (24hr)
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-3">
              Status
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              USD Coin
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              USDC
            </td>
            <td className="py-3 pr-4">
              <span className="font-body font-normal text-sm text-zinc-400">
                All
              </span>
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              500,000
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              No limit
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              —
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>

          {/* USDC expanded detail */}
          <tr>
            <td colSpan={7} className="bg-[#141416] px-6 py-4">
              <div className="space-y-4">
                <div>
                  <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
                    Approved chains
                  </span>
                  <div className="flex gap-1.5">
                    <ChainBadge chain="ETH" />
                    <ChainBadge chain="ARB" />
                    <ChainBadge chain="BASE" />
                    <ChainBadge chain="OP" />
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-body font-normal text-xs text-zinc-400 w-48">
                    Max approval per tx
                  </span>
                  <PolicyInput
                    value="500,000"
                    readOnly
                    className="w-32 text-right"
                  />
                  <span className="font-body font-normal text-xs text-zinc-400">
                    USDC
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-body font-normal text-xs text-zinc-400 w-48">
                    Max cumulative approval
                  </span>
                  <PolicyInput
                    value="2,000,000"
                    readOnly
                    className="w-32 text-right"
                  />
                  <span className="font-body font-normal text-xs text-zinc-400">
                    USDC (rolling 24h)
                  </span>
                </div>
                <div>
                  <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
                    Approval targets
                  </span>
                  <div className="flex flex-col gap-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <PolicyCheckbox checked={true} />
                      <span className="font-body font-normal text-xs text-zinc-300">
                        Whitelisted contracts only
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <PolicyCheckbox checked={false} />
                      <span className="font-body font-normal text-xs text-zinc-300">
                        Any verified contract
                      </span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <PolicyCheckbox checked={false} />
                      <span className="font-body font-normal text-xs text-zinc-300">
                        Any address
                      </span>
                    </label>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <PolicyCheckbox checked={true} />
                  <span className="font-body font-normal text-xs text-zinc-300">
                    Revoke existing approvals on policy update
                  </span>
                </label>
              </div>
            </td>
          </tr>

          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Wrapped Ether
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              WETH
            </td>
            <td className="py-3 pr-4">
              <span className="font-body font-normal text-sm text-zinc-400">
                All
              </span>
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              No limit
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              No limit
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              —
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              Wrapped stETH
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              wstETH
            </td>
            <td className="py-3 pr-4">
              <div className="flex gap-1">
                <ChainBadge chain="ETH" />
                <ChainBadge chain="ARB" />
              </div>
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-3 pr-4">
              1,000,000
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              No limit
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-3 pr-4">
              —
            </td>
            <td className="py-3">
              <div className="flex items-center gap-1.5">
                <StatusDot variant="success" />
                <span className="font-body font-normal text-sm text-zinc-300">
                  Active
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      {/* Bulk controls */}
      <div className="border-t border-[#1e1e22] pt-4 space-y-3">
        <SectionLabel className="text-xs block mb-2">
          Bulk Controls
        </SectionLabel>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Allow all stablecoins (USDC, USDT, DAI, FRAX)
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Allow all LSTs (wstETH, cbETH, rETH)
          </span>
        </label>
        <div className="flex items-center gap-3">
          <PolicyToggle checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Block all except listed
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 03 — Transfer Rules                                       */
/* ------------------------------------------------------------------ */

function TransferRules() {
  return (
    <section id="category-3">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={3} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Transfer Rules
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Control how value moves out of the account.
      </p>

      {/* Destination Restrictions */}
      <SectionLabel className="text-xs block mb-3">
        Destination Restrictions
      </SectionLabel>
      <div className="flex flex-col gap-2 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Whitelisted addresses only (recommended)
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Any address (operator discretion)
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Whitelisted addresses + verified contracts
          </span>
        </label>
      </div>

      {/* Adding New Destinations */}
      <SectionLabel className="text-xs block mb-3">
        Adding New Destinations
      </SectionLabel>
      <div className="flex flex-col gap-2 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Requires owner approval
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Operator can add with 48 hour delay
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Operator can add immediately
          </span>
        </label>
      </div>

      {/* Single Transaction Limits */}
      <SectionLabel className="text-xs block mb-3">
        Single Transaction Limits
      </SectionLabel>
      <div className="flex items-center gap-3 mb-4">
        <span className="font-body font-normal text-sm text-zinc-400 w-48">
          Max value per transfer
        </span>
        <PolicyInput value="100,000" readOnly className="w-32 text-right" />
        <span className="font-body font-normal text-xs text-zinc-400">
          USD equivalent
        </span>
      </div>

      <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
        Per-token overrides
      </span>
      <div className="space-y-2 pl-4 mb-6">
        {[
          { token: "USDC", val: "100,000" },
          { token: "WETH", val: "50 (~$150,000)" },
          { token: "wstETH", val: "25" },
        ].map((o) => (
          <div key={o.token} className="flex items-center gap-3">
            <span className="font-body font-normal text-xs text-zinc-400 w-20">
              {o.token}
            </span>
            <span className="font-body font-normal text-xs text-zinc-300">
              {o.val}
            </span>
          </div>
        ))}
      </div>

      {/* Rolling Limits */}
      <SectionLabel className="text-xs block mb-3">Rolling Limits</SectionLabel>
      <table className="w-full text-sm mb-6">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2 pr-4">
              Period
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2 pr-4">
              Max Outbound
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2 pr-4">
              Max Transfers
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2">
              Cooldown
            </th>
          </tr>
        </thead>
        <tbody>
          <tr className="border-b border-[#1e1e22]">
            <td className="font-body font-normal text-sm text-zinc-300 py-2 pr-4">
              24 hours
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-2 pr-4">
              250,000 USD
            </td>
            <td className="font-body font-normal text-sm text-zinc-300 py-2 pr-4">
              10
            </td>
            <td className="font-body font-normal text-sm text-zinc-400 py-2">
              0 min
            </td>
          </tr>
        </tbody>
      </table>

      {/* Large Transfer Handling */}
      <SectionLabel className="text-xs block mb-3">
        Large Transfer Handling (&gt;50,000 USD)
      </SectionLabel>
      <div className="flex flex-col gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Require owner co-signature
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Queue with 24 hour delay
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Require guardian approval (1 of 3)
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Block entirely
          </span>
        </label>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 04 — Parameter Constraints                                */
/* ------------------------------------------------------------------ */

function ParameterConstraints() {
  return (
    <section id="category-4">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={4} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Parameter Constraints
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Set bounds on specific function parameters.
      </p>

      {/* Aave v3 */}
      <SectionLabel className="text-xs block mb-3">
        Aave V3 — Parameter Constraints
      </SectionLabel>
      <div className="space-y-3 mb-6">
        <ParameterRow
          fn="supply()"
          params={[
            { name: "asset", val: "approved list" },
            { name: "amount", val: "max 500K USD" },
            { name: "onBehalfOf", val: "must equal account", check: true },
            { name: "referralCode", val: "any", check: true },
          ]}
        />
        <ParameterRow
          fn="borrow()"
          params={[
            { name: "asset", val: "approved" },
            { name: "amount", val: "max 200K USD" },
            {
              name: "interestRateMode",
              val: "Variable only (2)",
              check: true,
            },
            { name: "onBehalfOf", val: "must equal account", check: true },
          ]}
        />
        <ParameterRow
          fn="withdraw()"
          params={[
            { name: "asset", val: "approved" },
            { name: "amount", val: "max 500K USD / max 80% of supplied" },
            { name: "to", val: "must be in whitelist", check: true },
          ]}
        />
      </div>

      {/* Uniswap v3 */}
      <SectionLabel className="text-xs block mb-3">
        Uniswap V3 — Parameter Constraints
      </SectionLabel>
      <div className="space-y-3 mb-6">
        <ParameterRow
          fn="exactInputSingle()"
          params={[
            { name: "tokenIn", val: "approved" },
            { name: "tokenOut", val: "approved" },
            { name: "fee", val: "[500] [3000] [10000]" },
            { name: "recipient", val: "must equal account", check: true },
            { name: "amountIn", val: "max 200K USD" },
            {
              name: "amountOutMinimum",
              val: "min 95% expected (max 5% slippage)",
            },
            { name: "sqrtPriceLimitX96", val: "any", check: true },
          ]}
        />
      </div>

      {/* Global Slippage Settings */}
      <SectionLabel className="text-xs block mb-3">
        Global Slippage Settings
      </SectionLabel>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-body font-normal text-sm text-zinc-400 w-48">
            Default max slippage
          </span>
          <PolicyInput value="5%" readOnly className="w-20 text-right" />
        </div>
        <div>
          <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
            Per-protocol overrides
          </span>
          <div className="space-y-1 pl-4">
            <span className="font-body font-normal text-xs text-zinc-500 block">
              Uniswap v3: 3%
            </span>
            <span className="font-body font-normal text-xs text-zinc-500 block">
              1inch: 5%
            </span>
            <span className="font-body font-normal text-xs text-zinc-500 block">
              Curve: 1%
            </span>
          </div>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Block transactions with no slippage protection
          </span>
        </label>
      </div>
    </section>
  );
}

function ParameterRow({
  fn,
  params,
}: {
  fn: string;
  params: Array<{ name: string; val: string; check?: boolean }>;
}) {
  return (
    <div className="bg-[#141416] rounded px-4 py-3">
      <span className="font-mono text-xs text-zinc-300 font-medium block mb-2">
        {fn}
      </span>
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {params.map((p) => (
          <span key={p.name} className="font-body text-xs text-zinc-400">
            <span className="text-zinc-400">{p.name}</span>={p.val}
            {p.check !== undefined && (
              <span className="ml-1 inline-flex align-middle">
                <PolicyCheckbox checked={p.check} className="w-3 h-3" />
              </span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 05 — Rate Limits                                          */
/* ------------------------------------------------------------------ */

function RateLimits() {
  return (
    <section id="category-5">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={5} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Rate Limits
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Throttle transaction frequency and cumulative value.
      </p>

      {/* Transaction Frequency */}
      <SectionLabel className="text-xs block mb-3">
        Transaction Frequency
      </SectionLabel>
      <table className="w-full text-sm mb-2">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2 pr-4">
              Period
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2">
              Max Transactions
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            { period: "1 hour", max: "20" },
            { period: "24 hours", max: "100" },
            { period: "7 days", max: "500" },
          ].map((r) => (
            <tr key={r.period} className="border-b border-[#1e1e22]">
              <td className="font-body font-normal text-sm text-zinc-300 py-2 pr-4">
                {r.period}
              </td>
              <td className="font-body font-normal text-sm text-zinc-300 py-2">
                {r.max}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="space-y-1 mb-6">
        <span className="font-body font-normal text-xs text-zinc-400 block">
          Burst allowance: 5 transactions within 60 seconds
        </span>
        <span className="font-body font-normal text-xs text-zinc-400 block">
          Cooldown after burst: 300 seconds
        </span>
      </div>

      {/* Value Velocity */}
      <SectionLabel className="text-xs block mb-3">Value Velocity</SectionLabel>
      <table className="w-full text-sm mb-6">
        <thead>
          <tr className="border-b border-zinc-800">
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2 pr-4">
              Period
            </th>
            <th className="font-display font-light text-xs tracking-wider text-zinc-400 text-left py-2">
              Max Value
            </th>
          </tr>
        </thead>
        <tbody>
          {[
            { period: "1 hour", max: "500,000 USD" },
            { period: "24 hours", max: "2,000,000 USD" },
            { period: "7 days", max: "5,000,000 USD" },
          ].map((r) => (
            <tr key={r.period} className="border-b border-[#1e1e22]">
              <td className="font-body font-normal text-sm text-zinc-300 py-2 pr-4">
                {r.period}
              </td>
              <td className="font-body font-normal text-sm text-zinc-300 py-2">
                {r.max}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Value calculation */}
      <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
        Value calculation includes
      </span>
      <div className="flex flex-col gap-2 mb-6">
        {[
          { label: "Include swap input values", on: true },
          { label: "Include supply/deposit values", on: true },
          { label: "Include approval values", on: true },
          { label: "Include gas costs", on: false },
        ].map((c) => (
          <label
            key={c.label}
            className="flex items-center gap-2 cursor-pointer"
          >
            <PolicyCheckbox checked={c.on} />
            <span className="font-body font-normal text-sm text-zinc-300">
              {c.label}
            </span>
          </label>
        ))}
      </div>

      {/* Anomaly Detection */}
      <SectionLabel className="text-xs block mb-3">
        Anomaly Detection
      </SectionLabel>
      <div className="space-y-4">
        <div>
          <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
            Flag if tx value exceeds 3x average
          </span>
          <div className="flex gap-4">
            {[
              { label: "Block", on: false },
              { label: "Require owner confirmation", on: true },
              { label: "Notify only", on: false },
            ].map((c) => (
              <label
                key={c.label}
                className="flex items-center gap-2 cursor-pointer"
              >
                <PolicyCheckbox checked={c.on} />
                <span className="font-body font-normal text-xs text-zinc-300">
                  {c.label}
                </span>
              </label>
            ))}
          </div>
        </div>
        <div>
          <span className="font-body font-normal text-xs text-zinc-400 block mb-2">
            Flag if tx frequency exceeds 5x average hourly rate
          </span>
          <div className="flex gap-4">
            {[
              { label: "Block", on: false },
              { label: "Queue for review", on: true },
              { label: "Notify only", on: false },
            ].map((c) => (
              <label
                key={c.label}
                className="flex items-center gap-2 cursor-pointer"
              >
                <PolicyCheckbox checked={c.on} />
                <span className="font-body font-normal text-xs text-zinc-300">
                  {c.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 06 — Time Restrictions                                    */
/* ------------------------------------------------------------------ */

function TimeRestrictions() {
  const days = ["M", "T", "W", "T", "F", "S", "S"];
  const weekdayChecked = [true, true, true, true, true, false, false];

  return (
    <section id="category-6">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={6} className="w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Time Restrictions
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Define when operators can transact.
      </p>

      {/* Operating Hours */}
      <SectionLabel className="text-xs block mb-3">Operating Hours</SectionLabel>
      <div className="flex items-center gap-3 mb-4">
        <PolicyToggle checked={false} />
        <span className="font-body font-normal text-sm text-zinc-300">
          Restrict to schedule
        </span>
        <span className="font-body font-normal text-xs text-zinc-400 ml-2">
          Disabled
        </span>
      </div>

      <div className="opacity-40 pointer-events-none space-y-3 mb-6 pl-4">
        <div className="flex items-center gap-3">
          <span className="font-body font-normal text-xs text-zinc-400 w-28">
            Timezone
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            UTC
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-body font-normal text-xs text-zinc-400 w-28">
            Active hours
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            08:00 to 22:00
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-body font-normal text-xs text-zinc-400 w-28">
            Active days
          </span>
          <div className="flex gap-1">
            {days.map((d, i) => (
              <label
                key={`${d}-${i}`}
                className="flex flex-col items-center gap-1"
              >
                <span className="font-body font-normal text-[10px] text-zinc-400">
                  {d}
                </span>
                <PolicyCheckbox checked={weekdayChecked[i]} />
              </label>
            ))}
          </div>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-xs text-zinc-300">
            Allow with reduced limits
          </span>
        </label>
      </div>

      {/* Session Duration */}
      <SectionLabel className="text-xs block mb-3">
        Session Duration
      </SectionLabel>
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <span className="font-body font-normal text-xs text-zinc-400 w-52">
            Operator session length
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            8 hours
          </span>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Require re-auth after expiry
          </span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Auto-revoke if inactive for 7 days
          </span>
        </label>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Category 07 — Emergency Controls                                   */
/* ------------------------------------------------------------------ */

function EmergencyControls() {
  return (
    <section id="category-7">
      <div className="flex items-center gap-3 mb-2">
        <NumberedCircle number={7} className="border-zinc-600 w-10 h-10" />
        <h3 className="font-display font-light text-xl tracking-wider">
          Emergency Controls
        </h3>
      </div>
      <p className="font-body font-normal text-zinc-400 text-sm mb-6 ml-[52px]">
        Circuit breakers and intervention mechanisms.
      </p>

      {/* Guardian Pause */}
      <SectionLabel className="text-xs block mb-3">Guardian Pause</SectionLabel>
      <div className="space-y-3 mb-6">
        <label className="flex items-center gap-2">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Enabled
          </span>
        </label>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 pl-4">
          <span className="font-body font-normal text-xs text-zinc-400">
            Guardian count
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">3</span>
          <span className="font-body font-normal text-xs text-zinc-400">
            Required to pause
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            1 of 3
          </span>
          <span className="font-body font-normal text-xs text-zinc-400">
            Required to unpause
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            2 of 3
          </span>
          <span className="font-body font-normal text-xs text-zinc-400">
            Pause duration
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            72 hours
          </span>
        </div>
        <div className="pl-4 space-y-2">
          <span className="font-body font-normal text-xs text-zinc-400 block">
            Pause scope
          </span>
          <label className="flex items-center gap-2 cursor-pointer">
            <PolicyCheckbox checked={true} />
            <span className="font-body font-normal text-xs text-zinc-300">
              Freeze all operator activity
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <PolicyCheckbox checked={true} />
            <span className="font-body font-normal text-xs text-zinc-300">
              Freeze outbound transfers
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <PolicyCheckbox checked={false} />
            <span className="font-body font-normal text-xs text-zinc-300">
              Freeze all including owner
            </span>
          </label>
        </div>
      </div>

      {/* Owner Override */}
      <SectionLabel className="text-xs block mb-3">Owner Override</SectionLabel>
      <div className="space-y-3 mb-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Owner can bypass operator policies
          </span>
        </label>
        <div className="flex items-center gap-3 pl-4">
          <span className="font-body font-normal text-xs text-zinc-400 w-48">
            Owner bypass delay
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            0 hours (immediate)
          </span>
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <PolicyCheckbox checked={false} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Owner can bypass guardian pause
          </span>
        </label>
        <div className="flex items-center gap-3 pl-4">
          <span className="font-body font-normal text-xs text-zinc-400 w-48">
            Owner pause override delay
          </span>
          <span className="font-body font-normal text-sm text-zinc-300">
            24 hours
          </span>
        </div>
      </div>

      {/* Kill Switch */}
      <SectionLabel className="text-xs block mb-3">Kill Switch</SectionLabel>
      <div className="space-y-3 mb-6">
        <label className="flex items-center gap-2">
          <PolicyCheckbox checked={true} />
          <span className="font-body font-normal text-sm text-zinc-300">
            Enabled
          </span>
        </label>
        <div className="pl-4 space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-body font-normal text-xs text-zinc-400 w-28">
              Trigger
            </span>
            <span className="font-body font-normal text-xs text-zinc-300">
              Owner signature OR 2 of 3 guardians
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-body font-normal text-xs text-zinc-400 w-28">
              Duration
            </span>
            <span className="font-body font-normal text-xs text-zinc-300">
              Permanent until owner + 2 guardians sign
            </span>
          </div>
          <span className="font-body font-normal text-xs text-zinc-400 block mt-2">
            On activation
          </span>
          {[
            { label: "Revoke all sessions", on: true },
            { label: "Cancel queued txns", on: true },
            { label: "Notify guardians", on: true },
            { label: "Alert owner", on: true },
          ].map((c) => (
            <label
              key={c.label}
              className="flex items-center gap-2 cursor-pointer"
            >
              <PolicyCheckbox checked={c.on} />
              <span className="font-body font-normal text-xs text-zinc-300">
                {c.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Automatic Triggers */}
      <SectionLabel className="text-xs block mb-3">
        Automatic Triggers
      </SectionLabel>
      <div className="flex flex-col gap-2">
        {[
          {
            label: "Account value drops 20% in 1 hour",
            on: false,
          },
          { label: "3 policy violations in 1 hour", on: true },
          { label: "Operator from unknown IP", on: false },
          {
            label: "Transfer to non-whitelist address",
            on: true,
          },
        ].map((c) => (
          <label
            key={c.label}
            className="flex items-center gap-2 cursor-pointer"
          >
            <PolicyCheckbox checked={c.on} />
            <span className="font-body font-normal text-sm text-zinc-300">
              {c.label}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Right Panel — Live Policy Summary                                  */
/* ------------------------------------------------------------------ */

function PolicySummary() {
  return (
    <div className="col-span-3 border-l border-zinc-800 bg-[#111113] p-6 sticky top-[3.5rem] h-[calc(100vh-3.5rem)] overflow-y-auto">
      <SectionLabel className="block mb-4">Policy Summary</SectionLabel>

      <div className="font-body font-normal text-xs text-zinc-400 space-y-4">
        <div className="space-y-1">
          <p>
            <span className="text-zinc-500">Account:</span> Trading
            (0x7a3f...8b2e)
          </p>
          <p>
            <span className="text-zinc-500">Chains:</span> Ethereum, Arbitrum,
            Base
          </p>
          <p>
            <span className="text-zinc-500">Last updated:</span> 2026-02-18
            14:32 UTC
          </p>
          <p>
            <span className="text-zinc-500">Operators:</span> 2 active
          </p>
        </div>

        <div>
          <SectionLabel className="text-[10px] block mb-2">
            Allowed Contracts: 4
          </SectionLabel>
          <div className="space-y-0.5 pl-2">
            <p>Aave v3 Pool (all chains)</p>
            <p>Morpho Blue (Ethereum, Base)</p>
            <p>Uniswap v3 Router (all chains)</p>
            <p>1inch Aggregation Router (Arbitrum)</p>
          </div>
        </div>

        <div>
          <SectionLabel className="text-[10px] block mb-2">
            Token Controls
          </SectionLabel>
          <div className="space-y-0.5 pl-2">
            <p>Approved tokens: WETH, USDC, USDT, wstETH, cbETH</p>
            <p>Max approval per contract: 500,000 USDC equivalent</p>
          </div>
        </div>

        <div>
          <SectionLabel className="text-[10px] block mb-2">
            Transfer Rules
          </SectionLabel>
          <div className="space-y-0.5 pl-2">
            <p>Outbound transfers: Whitelisted addresses only</p>
            <p>Max single transfer: 100,000 USDC equivalent</p>
            <p>Daily transfer limit: 250,000 USDC equivalent</p>
          </div>
        </div>

        <div>
          <SectionLabel className="text-[10px] block mb-2">
            Rate Limits
          </SectionLabel>
          <div className="space-y-0.5 pl-2">
            <p>Max transactions/hour: 20</p>
            <p>Max value/hour: 500,000 USDC equivalent</p>
          </div>
        </div>

        <div>
          <SectionLabel className="text-[10px] block mb-2">
            Emergency
          </SectionLabel>
          <div className="space-y-0.5 pl-2">
            <p>Guardian pause: Enabled (3 guardians, 1-of-3 to pause)</p>
            <p>Owner override delay: 24 hours</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Page                                                          */
/* ------------------------------------------------------------------ */

function PolicyBuilderPage() {
  const activeCategory = useActiveCategory(CATEGORIES.length);

  return (
    <PolicyEngineLayout>
      <div className="grid grid-cols-12 gap-0 min-h-[calc(100vh-3.5rem)]">
        <CategoryNav activeNum={activeCategory} />

        {/* Main content area */}
        <div className="col-span-7 p-8 space-y-10 overflow-y-auto">
          <div>
            <h2 className="font-display font-light text-2xl tracking-wider mb-1">
              Policy Builder
            </h2>
            <p className="font-body font-normal text-sm text-zinc-400">
              Trading Account — 0x7a3f...8b2e
            </p>
          </div>

          <ContractWhitelist />
          <GradientDivider />
          <TokenControls />
          <GradientDivider />
          <TransferRules />
          <GradientDivider />
          <ParameterConstraints />
          <GradientDivider />
          <RateLimits />
          <GradientDivider />
          <TimeRestrictions />
          <GradientDivider />
          <EmergencyControls />
        </div>

        <PolicySummary />
      </div>
    </PolicyEngineLayout>
  );
}

export default PolicyBuilderPage;
