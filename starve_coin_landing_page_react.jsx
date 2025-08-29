import React from "react";
import { motion } from "framer-motion";
import { Twitter, Send, Globe, Copy, Lock, Gift, Megaphone, Wrench } from "lucide-react";

/**
 * StarveCoin Landing Page (single-file React component)
 * - Tailwind CSS for styling
 * - Framer Motion for tasteful animations
 * - Lucide icons for visuals
 *
 * Quick edit zone: customize values below and deploy.
 */
const CONFIG = {
  name: "StarveCoin",
  symbol: "STARVE",
  tagline: "The coin that feeds your bags while starving the market.",
  chain: "Ethereum", // "Ethereum" | "BSC" | "Solana"
  contract: "0xYOUR_CONTRACT_ADDRESS_HERE",
  twitter: "https://x.com/KaloAlbert54613",
  dex: "#", // your Uniswap / PancakeSwap / Raydium link
  totalSupply: "420,690,000,000",
  sections: {
    tokenomics: [
      { label: "Liquidity Locked", value: "50%" },
      { label: "Community Rewards", value: "25%" },
      { label: "Marketing & Memes", value: "15%" },
      { label: "Dev Wallet", value: "10%" },
    ],
    utility: [
      "Meme-to-Earn: create memes, earn $STARVE",
      "Food Fight NFTs: exclusive drops",
      "Starvation Staking: lock tokens, grow your bag",
    ],
  },
};

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur">
      <Icon className="w-6 h-6" />
      <div>
        <p className="text-sm/5 text-white/70">{label}</p>
        <p className="text-lg font-semibold">{value}</p>
      </div>
    </div>
  );
}

function Pill({ children }) {
  return (
    <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs">
      {children}
    </span>
  );
}

export default function StarveLanding() {
  const [copied, setCopied] = React.useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.contract);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {}
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-orange-600 via-amber-600 to-yellow-600 text-white">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur bg-black/10 border-b border-white/10">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            {/* Inline logo token (SVG) */}
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-yellow-300 text-black font-extrabold shadow-lg">
              $
            </span>
            <span className="font-bold tracking-tight text-lg">
              {CONFIG.name} <span className="text-white/70">${CONFIG.symbol}</span>
            </span>
          </a>
          <div className="flex items-center gap-2">
            <a href={CONFIG.twitter} target="_blank" className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 transition">
              <div className="flex items-center gap-2"><Twitter className="w-4 h-4"/> <span className="text-sm">Twitter</span></div>
            </a>
            <a href={CONFIG.telegram} target="_blank" className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 transition">
              <div className="flex items-center gap-2"><Send className="w-4 h-4"/> <span className="text-sm">Telegram</span></div>
            </a>
            <a href="#buy" className="px-4 py-2 rounded-2xl bg-black/70 hover:bg-black/80 transition text-sm font-semibold shadow">
              Buy ${CONFIG.symbol}
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%),radial-gradient(circle_at_80%_30%,white,transparent_35%)]"/>
        <div className="mx-auto max-w-6xl px-4 pt-20 pb-16 grid md:grid-cols-2 gap-10 items-center">
          <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}}>
            <div className="inline-flex items-center gap-2 mb-4">
              <Pill>Community-Driven</Pill>
              <Pill>{CONFIG.chain}</Pill>
              <Pill>420,690,000,000 Supply</Pill>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
              Hungry for gains? <span className="text-black">{CONFIG.name}</span> is served 🍔
            </h1>
            <p className="mt-4 text-white/85 text-lg max-w-xl">
              {CONFIG.tagline}
            </p>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <a href="#buy" className="px-5 py-3 rounded-2xl bg-black/80 hover:bg-black/90 font-semibold shadow-lg">
                Buy on DEX
              </a>
              <a href="#tokenomics" className="px-5 py-3 rounded-2xl bg-white/15 hover:bg-white/20 border border-white/15 font-semibold">
                View Tokenomics
              </a>
            </div>

            <div className="mt-6 p-3 rounded-2xl bg-white/10 border border-white/15 w-full sm:max-w-xl">
              <p className="text-xs uppercase tracking-wide text-white/70">Contract</p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <code className="text-sm break-all">{CONFIG.contract}</code>
                <button onClick={copy} className="shrink-0 px-3 py-2 rounded-xl bg-black/60 hover:bg-black/70 border border-white/10">
                  <div className="flex items-center gap-2 text-sm"><Copy className="w-4 h-4"/>{copied?"Copied":"Copy"}</div>
                </button>
              </div>
              <p className="mt-2 text-xs text-white/60">Always verify the contract address before trading.</p>
            </div>
          </motion.div>

          <motion.div initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}} transition={{duration:0.6, delay:0.05}}
            className="relative">
            {/* Token art placeholder */}
            <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-yellow-300 to-amber-400 border-8 border-black/20 shadow-2xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-7xl">🥵</div>
                <div className="mt-2 font-extrabold text-black text-2xl">${CONFIG.symbol}</div>
              </div>
            </div>
            <p className="mt-3 text-sm text-white/80 text-center">Replace this tile with your exported logo image when ready.</p>
          </motion.div>
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid md:grid-cols-3 gap-4">
          <Stat icon={Globe} label="Meme Power" value="Built to go viral"/>
          <Stat icon={Lock} label="Scarcity & Fun" value={`${CONFIG.totalSupply} supply`}/>
          <Stat icon={Gift} label="Community-Driven" value="No VC, just vibes"/>
        </div>
      </section>

      {/* Tokenomics */}
      <section id="tokenomics" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl md:text-4xl font-extrabold">Tokenomics</h2>
        <p className="mt-2 text-white/80">Fair, transparent, and meme-optimized numbers.</p>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONFIG.sections.tokenomics.map((t) => (
            <div key={t.label} className="rounded-2xl bg-white/10 border border-white/15 p-5">
              <p className="text-white/70 text-sm">{t.label}</p>
              <p className="text-2xl font-extrabold mt-1">{t.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-2xl bg-white/5 border border-white/10 p-5">
          <div className="flex items-center gap-3 text-white/80"><Megaphone className="w-5 h-5"/><p className="text-sm">Numbers are illustrative. Update before launch.</p></div>
        </div>
      </section>

      {/* Utility */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl md:text-4xl font-extrabold">Utility</h2>
        <ul className="mt-4 grid md:grid-cols-3 gap-4">
          {CONFIG.sections.utility.map((u, i) => (
            <li key={i} className="rounded-2xl bg-white/10 border border-white/15 p-5">{u}</li>
          ))}
        </ul>
      </section>

      {/* How to Buy */}
      <section id="buy" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-3xl md:text-4xl font-extrabold">How to Buy ${CONFIG.symbol}</h2>
        <ol className="mt-4 grid md:grid-cols-2 gap-4 list-decimal list-inside text-white/90">
          <li className="rounded-2xl bg-white/10 border border-white/15 p-5">Download a crypto wallet (Metamask / TrustWallet).</li>
          <li className="rounded-2xl bg-white/10 border border-white/15 p-5">Fund it with {CONFIG.chain === "Ethereum" ? "ETH" : CONFIG.chain === "BSC" ? "BNB" : "SOL"}.</li>
          <li className="rounded-2xl bg-white/10 border border-white/15 p-5">Verify and paste the contract: <span className="font-mono">{CONFIG.contract}</span>.</li>
          <li className="rounded-2xl bg-white/10 border border-white/15 p-5">Trade on your DEX: <a className="underline" href={CONFIG.dex} target="_blank">Open DEX</a>.</li>
        </ol>
      </section>

      {/* Socials */}
      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="grid sm:grid-cols-3 gap-4">
          <a href={CONFIG.twitter} target="_blank" className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/15 p-5 hover:bg-white/15 transition">
            <Twitter className="w-5 h-5"/> <span>@StarveCoin</span>
          </a>
          <a href={CONFIG.telegram} target="_blank" className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/15 p-5 hover:bg-white/15 transition">
            <Send className="w-5 h-5"/> <span>Join Telegram</span>
          </a>
          <a href={CONFIG.dex} target="_blank" className="flex items-center justify-center gap-2 rounded-2xl bg-white/10 border border-white/15 p-5 hover:bg-white/15 transition">
            <Globe className="w-5 h-5"/> <span>Trade on DEX</span>
          </a>
        </div>
      </section>

      {/* Disclaimer */}
      <footer className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-2xl bg-black/30 border border-white/15 p-5">
          <p className="text-sm text-white/70">
            Disclaimer: {CONFIG.name} ($
            {CONFIG.symbol}) is a meme coin with no intrinsic value or expectation of financial return. It is for entertainment and community-building purposes only. Always do your own research and never invest more than you can afford to lose.
          </p>
        </div>
        <p className="mt-5 text-center text-xs text-white/60">© {new Date().getFullYear()} {CONFIG.name}. All rights reserved.</p>
      </footer>
    </div>
  );
}
