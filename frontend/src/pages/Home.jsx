import { useEffect, useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SpecimenGrid from "../components/SpecimenGrid";

// Portfolio-only fixtures: invented specimen records, not laboratory data.
const DEMO_MODE = import.meta.env.MODE === "demo";
const DEMO_ITEMS = [
    ["Field mushroom", "Agaricus campestris"],
    ["Oyster mushroom", "Pleurotus ostreatus"],
    ["Shiitake", "Lentinula edodes"],
    ["Turkey tail", "Trametes versicolor"],
    ["Lion's mane", "Hericium erinaceus"],
    ["Fly agaric", "Amanita muscaria"],
    ["Common ink cap", "Coprinopsis atramentaria"],
    ["Wood ear", "Auricularia auricula-judae"],
].map(([commonName, scientificName], index) => ({
    id: `demo-${index + 1}`,
    taxonomy: { commonName, scientificName },
    ecology: { images: [] },
}));

export default function Home() {
    const [items, setItems] = useState(DEMO_MODE ? DEMO_ITEMS : []);
    const [query, setQuery] = useState("");
    const [status, setStatus] = useState(DEMO_MODE ? "done" : "loading");
    const [error, setError] = useState("");

    useEffect(() => {
        if (DEMO_MODE) return;
        async function load() {
            try {
                setStatus("loading");
                setError("");
                const res = await fetch("/api/fungi");
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                const data = await res.json();
                const list = Array.isArray(data) ? data : (data.fungi ?? data.data ?? []);
                setItems(list);
                setStatus("done");
            } catch (e) {
                setStatus("error");
                setError(e?.message || String(e));
            }
        }
        load();
    }, []);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return items;
        return items.filter((x) => {
            const common = (x?.taxonomy?.commonName ?? "").toLowerCase();
            const sci = (x?.taxonomy?.scientificName ?? "").toLowerCase();
            return common.includes(q) || sci.includes(q);
        });
    }, [items, query]);

    return (
        <div className="min-h-screen bg-white text-zinc-900">
            <Navbar />
            {DEMO_MODE && (
                <div className="bg-amber-50 border-b border-amber-200 px-4 py-3 text-center text-sm text-amber-900" role="status">
                    Portfolio demo · Fictional specimen records · Read-only · No Firebase connection
                </div>
            )}
            <Hero query={query} setQuery={setQuery} />

            {status === "loading" && (
                <div className="mx-auto max-w-6xl px-4 py-10 text-zinc-600">Loading...</div>
            )}

            {status === "error" && (
                <div className="mx-auto max-w-6xl px-4 py-10">
                    <div className="font-bold">Error loading fungi</div>
                    <pre className="mt-2 whitespace-pre-wrap text-sm text-zinc-700">{error}</pre>
                </div>
            )}

            {status === "done" && (filtered.length > 0 ? (
                <SpecimenGrid items={filtered.slice(0, 12)} />
            ) : (
                <p className="mx-auto max-w-6xl px-4 py-10 text-center text-zinc-600">No matching specimens.</p>
            ))}
        </div>
    );
}
