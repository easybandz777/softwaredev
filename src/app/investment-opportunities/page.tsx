import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
    ShieldCheck,
    Lock,
    Users,
    Rocket,
    Smartphone,
    AlertTriangle,
    LineChart,
    FlaskConical,
    Wallet,
} from "lucide-react";

export const metadata: Metadata = {
    title: "Investment Opportunities | QUANT LAB USA — MYCYPHER and Freedom Algo",
    description:
        "Early investment opportunities from QUANT LAB USA: MYCYPHER, post-quantum encrypted messaging and team workspaces (10% stakes for $150,000), and Freedom Algo, a gated $64,000 raise to test an automated Nasdaq-100 futures system. Accredited investors only.",
    openGraph: {
        title: "Investment Opportunities | QUANT LAB USA",
        description:
            "MYCYPHER: 10% stakes for $150,000. Freedom Algo: $64,000 in three gated tranches. Accredited investors only.",
        url: "https://quantlabusa.dev/investment-opportunities",
        type: "website",
    },
    alternates: {
        canonical: "https://quantlabusa.dev/investment-opportunities",
    },
};

const card = "rounded-2xl border border-white/8 bg-[#0d1526]/70 backdrop-blur-sm";
const label = "text-xs font-semibold tracking-[0.2em] uppercase text-sky-400 mb-4";

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
    return (
        <div className="w-11 h-11 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-4">
            <Icon className="w-5 h-5 text-sky-400" />
        </div>
    );
}

function OpenBadge() {
    return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Open now
        </span>
    );
}

function ListCard({ icon, title, items }: { icon: LucideIcon; title: string; items: string[] }) {
    return (
        <div className={`${card} p-7`}>
            <IconBadge icon={icon} />
            <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
            <ul className="space-y-2 text-gray-400 leading-relaxed list-disc pl-5">
                {items.map((s) => (
                    <li key={s}>{s}</li>
                ))}
            </ul>
        </div>
    );
}

function Terms({ rows }: { rows: { term: string; detail: string }[] }) {
    return (
        <div className={`${card} divide-y divide-white/8`}>
            {rows.map(({ term, detail }) => (
                <div key={term} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 p-5">
                    <p className="font-semibold text-white">{term}</p>
                    <p className="text-gray-400 leading-relaxed">{detail}</p>
                </div>
            ))}
        </div>
    );
}

function Figures({ items }: { items: { value: string; label: string }[] }) {
    return (
        <div className={`${card} p-6 grid grid-cols-1 sm:grid-cols-3 gap-6`}>
            {items.map(({ value, label: l }) => (
                <div key={value}>
                    <p className="text-3xl font-bold text-sky-400 leading-tight">{value}</p>
                    <p className="text-sm text-gray-400 mt-1">{l}</p>
                </div>
            ))}
        </div>
    );
}

const mycypherTerms = [
    { term: "Status", detail: "Open now to accredited investors." },
    {
        term: "Stake",
        detail: "10% ownership in the MYCYPHER business for $150,000, issued by QUANT LAB USA INC (directly or through a MYCYPHER subsidiary) as set out in the investment documents.",
    },
    { term: "Availability", detail: "A limited number of 10% stakes in this early round." },
    { term: "Who can invest", detail: "Accredited investors only. Accredited status is verified before any investment." },
    {
        term: "Governance",
        detail: "The founder keeps control of security decisions, release signing keys and how user data is handled, so users can keep trusting MYCYPHER.",
    },
    { term: "Documents", detail: "Every term is subject to definitive investment documents." },
];

const freedomTerms = [
    { term: "Status", detail: "Open now to accredited investors." },
    {
        term: "Issuer",
        detail: "QUANT LAB USA INC (directly or through a Freedom Algo subsidiary), as set out in the investment documents.",
    },
    {
        term: "Amount",
        detail: "$64,000 in three tranches: $32,000 at closing, $12,000 after the holdout test passes, and $20,000 after the forward test and one prop-firm evaluation pass.",
    },
    {
        term: "What investors get",
        detail: "50% of Freedom Algo's net income, shared pro rata, until each stage of money reaches its payback target: 5x for the $32,000 paid at closing, 3x for the $12,000 paid after the holdout test, 2x for the $20,000 paid after the live test (about 3.7x overall). Then 10% of net income for 3 more years.",
    },
    {
        term: "Net income",
        detail: "All money Freedom Algo receives (prop-firm payouts, and any licensing or sale of the system) minus direct costs: evaluation fees and resets, market data and machines. No salary or management fee is taken out first.",
    },
    { term: "Payments", detail: "Quarterly, with a statement." },
    {
        term: "Minimum",
        detail: "$8,000, one-eighth of the round: $4,000 at closing, $1,500 after the holdout test passes and $2,500 after the live test passes.",
    },
    {
        term: "Extra rights",
        detail: "If a later investor in this round gets better terms, everyone gets them, and investors get the first chance to fund a scale-up if the system passes.",
    },
    {
        term: "Use of funds",
        detail: "Market data, infrastructure, AI engineering, prop-firm evaluation fees, legal set-up and contingency only. No salary or management fee, and no investor money is used as trading capital.",
    },
    { term: "If a gate fails", detail: "Spending stops, and unspent funds are returned pro rata, as set out in the investment documents." },
    { term: "Reporting", detail: "A monthly spend report with receipts, and the independent judge's full report within 30 days of each gate." },
    {
        term: "Control",
        detail: "The founder keeps sole control of the trading accounts, as prop-firm rules require. Investors receive no signals and no account access.",
    },
    { term: "Who can invest", detail: "Accredited investors only. Accredited status is verified before any investment." },
];

export default function InvestmentOpportunitiesPage() {
    return (
        <main className="min-h-screen bg-quant-bg text-quant-text">
            <section className="pt-32 pb-10 relative overflow-hidden">
                <div className="absolute top-0 left-1/3 w-[600px] h-[600px] bg-quant-blue/8 rounded-full blur-[160px] pointer-events-none" />
                <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                    <nav className="text-sm text-gray-500 mb-6" aria-label="Breadcrumb">
                        <Link href="/" className="hover:text-sky-400">Home</Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-300">Investment Opportunities</span>
                    </nav>
                    <span className="inline-block text-quant-blue text-sm font-semibold tracking-[0.2em] uppercase mb-5">
                        Investment Opportunities · accredited investors only
                    </span>
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
                        Invest early in what QUANT LAB USA is building.
                    </h1>
                    <p className="text-gray-400 text-lg md:text-xl leading-relaxed max-w-3xl">
                        Two opportunities from QUANT LAB USA INC are open now to accredited investors: a
                        stake in MYCYPHER, our post-quantum encrypted messenger and team workspace, and a
                        gated raise to test Freedom Algo, our automated futures research system.
                    </p>
                </div>
            </section>

            <section className="pb-6 relative">
                <div className="container mx-auto px-6 max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-5">
                    <a href="#mycypher" className={`${card} p-7 hover:border-sky-500/40 transition-colors block`}>
                        <div className="flex items-center gap-3 mb-4">
                            <Image src="/images/mycypher/mycypher-mark.webp" alt="" width={40} height={40} className="rounded-lg" />
                            <span className="text-white text-lg font-bold tracking-[0.08em]">MYCYPHER</span>
                            <span className="ml-auto"><OpenBadge /></span>
                        </div>
                        <p className="text-2xl font-bold text-sky-400">10% for $150,000</p>
                        <p className="text-gray-400 mt-2 leading-relaxed">
                            Encrypted messaging and team workspaces, live on web, iPhone, Mac and Windows.
                        </p>
                    </a>
                    <a href="#freedom-algo" className={`${card} p-7 hover:border-sky-500/40 transition-colors block`}>
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                                <LineChart className="w-5 h-5 text-sky-400" />
                            </div>
                            <span className="text-white text-lg font-bold tracking-[0.08em]">FREEDOM ALGO</span>
                            <span className="ml-auto"><OpenBadge /></span>
                        </div>
                        <p className="text-2xl font-bold text-sky-400">$64,000 in 3 gated tranches</p>
                        <p className="text-gray-400 mt-2 leading-relaxed">
                            A pre-registered test of an automated Nasdaq-100 futures system. Investors get 50% of net income until paid back up to 5x, then 10% for 3 years.
                        </p>
                    </a>
                </div>
            </section>

            {/* ───────────── MYCYPHER ───────────── */}
            <section id="mycypher" className="pt-16 pb-4 relative scroll-mt-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex items-center gap-4 mb-5">
                        <Image src="/images/mycypher/mycypher-mark.webp" alt="MYCYPHER logo" width={56} height={56} className="rounded-xl" />
                        <span className="text-white text-2xl font-bold tracking-[0.08em]">MYCYPHER</span>
                        <OpenBadge />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                        Own part of the private workspace built for the quantum era.
                    </h2>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                        MYCYPHER is an end-to-end encrypted messenger and team workspace: direct chats,
                        workspaces with channels and roles, voice and video calls, scheduling and
                        reminders, every one of them end-to-end encrypted by default, with no phone
                        numbers and a relay that cannot read anything. It is built on public,
                        peer-reviewed standards: NIST&apos;s post-quantum algorithms, the IETF&apos;s
                        Messaging Layer Security for groups (RFC 9420), SFrame for calls (RFC 9605) and
                        Signal&apos;s published key-agreement and ratchet designs.
                    </p>
                    <Figures
                        items={[
                            { value: "10% stake", label: "ownership per investment" },
                            { value: "$150,000", label: "per 10% stake" },
                            { value: "$1.5M", label: "valuation after the investment (post-money)" },
                        ]}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                        <ListCard
                            icon={Smartphone}
                            title="Where it stands"
                            items={[
                                "Live at mycypher.tech, on the App Store (iPhone and iPad), and as Mac and Windows apps; Android in closed testing.",
                                "Release 1.2.3 (November 2026): 6,814 automated tests and several rounds of adversarial review and browser testing.",
                                "Early stage, before revenue; founder-led.",
                            ]}
                        />
                        <ListCard
                            icon={Lock}
                            title="What sets it apart"
                            items={[
                                "No phone number or email: an account is a cryptographic key.",
                                "Post-quantum hybrid identity, key agreement and sealed sender (NIST ML-KEM-768 and ML-DSA-65).",
                                "Encrypted team workspaces with channels and admin roles, which Signal does not offer.",
                                "A duress PIN that opens a decoy vault.",
                            ]}
                        />
                        <ListCard
                            icon={ShieldCheck}
                            title="What the investment pays for: security"
                            items={[
                                "Independent security audits, with the reports published.",
                                "A quantum-safe ratchet for every message, and quantum-safe groups.",
                                "A public bug bounty and machine-checked protocol proofs.",
                            ]}
                        />
                        <ListCard
                            icon={Rocket}
                            title="What the investment pays for: business"
                            items={[
                                "Company, legal and compliance set-up for business customers.",
                                "The first paying teams, and the public launch.",
                                "The Android release and the rest of the product roadmap.",
                            ]}
                        />
                    </div>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mt-8 mb-6">
                        Free apps dominate personal messaging, but teams in law, healthcare, finance,
                        government contracting and journalism pay for communication they can verify.
                        Their security reviews ask for audit reports, quantum readiness and key
                        verification, and governments have set deadlines for quantum-safe cryptography
                        around 2030 to 2033. MYCYPHER&apos;s plan is to become the most verifiably secure
                        messenger and to sell encrypted workspaces to these teams.
                    </p>
                    <p className={label}>MYCYPHER terms</p>
                    <Terms rows={mycypherTerms} />
                </div>
            </section>

            {/* ───────────── Freedom Algo ───────────── */}
            <section id="freedom-algo" className="pt-20 pb-4 relative scroll-mt-24">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="flex items-center gap-4 mb-5">
                        <div className="w-14 h-14 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
                            <LineChart className="w-7 h-7 text-sky-400" />
                        </div>
                        <span className="text-white text-2xl font-bold tracking-[0.08em]">FREEDOM ALGO</span>
                        <OpenBadge />
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
                        Fund a decisive, pre-registered test of an automated futures system.
                    </h2>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                        Freedom Algo trades CME E-mini Nasdaq-100 futures (NQ) during regular hours, one
                        or two contracts at a time. It does not read chart patterns or indicators: it
                        reads the exchange&apos;s own trade record and acts only when the right session,
                        a known price level and a specific pattern of buying and selling line up. Every
                        trade has a fixed stop, a fixed target and a time limit, and the system is flat
                        by 15:55 ET.
                    </p>
                    <Figures
                        items={[
                            { value: "$64,000", label: "total raise, in three tranches" },
                            { value: "$32,000", label: "released at closing; the rest only as gates pass" },
                            { value: "≈1 in 5", label: "the lab's planning estimate that the system passes" },
                        ]}
                    />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
                        <ListCard
                            icon={FlaskConical}
                            title="Where it stands"
                            items={[
                                "The research system is built: about 81,000 lines of Python and 142,000 lines of tests, with 11,199 of 11,200 tests passing.",
                                "An AI red team separate from the builders ran 243 attacks and found 38 real defects, all fixed and re-verified.",
                                "Every result so far comes from synthetic data. No real market data has been bought, and the live trading path is not built yet.",
                            ]}
                        />
                        <ListCard
                            icon={Wallet}
                            title="How the money is protected"
                            items={[
                                "Money waits for evidence: tranches are released only on passes at gates fixed before any data is bought.",
                                "A failed gate stops spending, and unspent funds are returned pro rata.",
                                "No investor money trades: if the system passes, trading capital comes from prop firms, where the most an account can lose is its fees.",
                            ]}
                        />
                    </div>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mt-8 mb-6">
                        The test runs in stages that each must pass: lock the validation protocol, check a
                        one-month sample of real data, finish the pre-data checks, a walk-forward test on
                        2018 to 2023, a sealed holdout scored exactly once, and finally a forward test at
                        reduced size and a prop-firm evaluation. Pessimistic fills, the sealed holdout and
                        corrections for luck make a false pass unlikely. Size any commitment for the most
                        likely outcome: the program stops at a gate.
                    </p>
                    <p className={label}>What investors get</p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-5">
                        {[
                            { stage: "Stage A", amount: "$32,000", when: "Paid at closing; carries the one-in-five risk", target: "5x" },
                            { stage: "Stage B", amount: "$12,000", when: "Paid only after the holdout test passes", target: "3x" },
                            { stage: "Stage C", amount: "$20,000", when: "Paid only after the live test passes", target: "2x" },
                        ].map((st) => (
                            <div key={st.stage} className={`${card} p-6`}>
                                <p className="text-sm font-semibold text-gray-200">
                                    {st.stage} · {st.amount}
                                </p>
                                <p className="text-sm text-gray-400 mt-1">{st.when}</p>
                                <p className="text-4xl font-bold text-sky-400 mt-4 leading-none">{st.target}</p>
                                <p className="text-xs text-gray-500 mt-1">payback target</p>
                            </div>
                        ))}
                    </div>
                    <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                        Investors as a group receive 50% of Freedom Algo&apos;s net income until every stage
                        reaches its payback target, then 10% for three more years. An $8,000 investor pays
                        $4,000 at closing and the other $4,000 only as tests pass; if the system works, they
                        receive one-eighth of the investors&apos; share until they have received $29,500. The
                        targets are limits, not promises: the most likely outcome is that the program stops
                        at a gate and unspent money is returned.
                    </p>
                    <p className={label}>Freedom Algo terms</p>
                    <Terms rows={freedomTerms} />
                </div>
            </section>

            <section className="py-16 relative">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className="rounded-2xl border border-sky-500/30 bg-sky-500/10 p-8">
                        <div className="flex items-start gap-4">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
                                <Users className="w-5 h-5 text-sky-300" />
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold text-white mb-2">Interested?</h2>
                                <p className="text-gray-300 leading-relaxed mb-5">
                                    Send a short note about yourself and say which opportunity interests you.
                                    Under a confidentiality agreement, we will share a walkthrough, the
                                    detailed documents and, for Freedom Algo, the white paper and the code.
                                </p>
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center rounded-xl bg-sky-500 px-6 py-3 font-semibold text-white hover:bg-sky-400 transition-colors"
                                >
                                    Contact us about investing
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="pt-0 pb-24 relative">
                <div className="container mx-auto px-6 max-w-4xl">
                    <div className={`${card} p-6 flex gap-4`}>
                        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                        <div className="text-sm text-gray-400 leading-relaxed space-y-3">
                            <p>
                                <span className="font-semibold text-gray-200">Important.</span> This page is for
                                information only and is not an offer to sell, or a solicitation of an offer to
                                buy, any security to anyone who is not an accredited investor. Any offer will be
                                made only through definitive documents issued by QUANT LAB USA INC. Investing in
                                early-stage ventures is highly risky, and you could lose your entire
                                investment.
                            </p>
                            <p>
                                MYCYPHER has no revenue yet, competes with large free apps and depends on one
                                founder. Freedom Algo has no real-market results: every figure above comes from
                                synthetic data, the program may stop at any gate, and futures trading involves
                                substantial risk of loss. Statements about plans and markets are forward-looking
                                and may not happen.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
