import { useMemo, useState } from "react";

function MushroomIcon() {
    return (
        <svg aria-hidden="true" viewBox="0 0 120 100" className="h-24 w-28" fill="none">
            <path d="M51 48h18l4 36c-7 5-19 5-26 0z" fill="#f3e5cb" stroke="#8d7559" strokeWidth="2"/>
            <path d="M12 53C15 24 34 10 60 10s45 14 48 43c-28 13-68 13-96 0Z" fill="#9d684d" stroke="#704734" strokeWidth="2"/>
            <path d="M25 48c20 6 50 6 70 0" stroke="#d5a98a" strokeWidth="2" strokeLinecap="round"/>
            <ellipse cx="36" cy="33" rx="6" ry="4" fill="#e4c2a1"/>
            <ellipse cx="65" cy="24" rx="7" ry="4" fill="#e4c2a1"/>
            <ellipse cx="84" cy="39" rx="5" ry="3" fill="#e4c2a1"/>
            <path d="M25 90h70" stroke="#b6a995" strokeWidth="2" strokeLinecap="round"/>
        </svg>
    );
}

export default function DemoCatalog({ items, query, setQuery }) {
    const [advanced, setAdvanced] = useState(false);
    const [field, setField] = useState("all");
    const [sort, setSort] = useState("original");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        const matches = items.filter(({ taxonomy }) => {
            const common = taxonomy.commonName.toLowerCase();
            const scientific = taxonomy.scientificName.toLowerCase();
            return field === "common" ? common.includes(q)
                : field === "scientific" ? scientific.includes(q)
                : common.includes(q) || scientific.includes(q);
        });
        if (sort === "common") matches.sort((a, b) => a.taxonomy.commonName.localeCompare(b.taxonomy.commonName));
        if (sort === "scientific") matches.sort((a, b) => a.taxonomy.scientificName.localeCompare(b.taxonomy.scientificName));
        return matches;
    }, [items, query, field, sort]);

    function reset() {
        setQuery("");
        setField("all");
        setSort("original");
    }

    return (
        <div className="min-h-screen bg-white text-zinc-900">
            <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95">
                <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main navigation">
                    <a href="#top" className="font-semibold tracking-wide">🍄 FungiLib</a>
                    <div className="flex gap-5 text-xs font-medium uppercase tracking-widest text-zinc-600">
                        <a href="#catalog">Catalog</a>
                        <a href="#about">About</a>
                        <a href="https://github.com/ghost47x/FungiLib-Project" target="_blank" rel="noreferrer">GitHub</a>
                    </div>
                </nav>
            </header>
            <main id="top" className="scroll-mt-20">
                <div className="border-b border-amber-200 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900">
                    Portfolio demo · Fictional specimen records · Read-only · No Firebase connection
                </div>
                <section className="border-b border-black/10 bg-[#f4f1ec] px-5 py-14 text-center">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-600">Digital herbarium • Academic prototype</p>
                    <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-700 md:text-6xl">MUSHROOMS & FUNGI</h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600">Explore a demonstration catalog inspired by the original FungiLib research project.</p>
                    <div className="mx-auto mt-7 flex max-w-2xl flex-wrap items-center justify-center gap-2">
                        <input type="search" aria-label="Search specimens" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search common or scientific names..." className="min-w-0 flex-1 basis-56 rounded-md border border-black/15 bg-white px-4 py-3 text-sm focus:outline-2 focus:outline-stone-500"/>
                        <button type="button" aria-expanded={advanced} aria-controls="advanced-filters" onClick={() => setAdvanced(!advanced)} className="rounded-md border border-black/15 bg-white px-4 py-3 text-sm hover:bg-stone-50">Advanced search {advanced ? "−" : "+"}</button>
                    </div>
                    {advanced && (
                        <div id="advanced-filters" className="mx-auto mt-4 flex max-w-2xl flex-wrap items-end justify-center gap-3 rounded-xl border border-stone-200 bg-white p-4 text-left text-sm">
                            <label className="flex flex-1 flex-col gap-1">Search field
                                <select value={field} onChange={(e) => setField(e.target.value)} className="rounded-md border border-stone-300 p-2">
                                    <option value="all">All names</option><option value="common">Common name</option><option value="scientific">Scientific name</option>
                                </select>
                            </label>
                            <label className="flex flex-1 flex-col gap-1">Sort by
                                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border border-stone-300 p-2">
                                    <option value="original">Default order</option><option value="common">Common name A–Z</option><option value="scientific">Scientific name A–Z</option>
                                </select>
                            </label>
                            <button type="button" onClick={reset} className="rounded-md bg-stone-100 px-4 py-2 hover:bg-stone-200">Reset</button>
                        </div>
                    )}
                </section>
                <section id="catalog" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-semibold">Specimen catalog</h2>
                            <p aria-live="polite" className="mt-1 text-sm text-stone-500">{filtered.length} of {items.length} demo specimens</p>
                        </div>
                        {(query || field !== "all" || sort !== "original") && <button type="button" onClick={reset} className="rounded-md border border-stone-200 px-3 py-2 text-sm hover:bg-stone-50">Clear filters</button>}
                    </div>
                    {filtered.length === 0 ? (
                        <div className="mt-6 rounded-xl border border-dashed border-stone-300 p-12 text-center">
                            <p>No matching specimens.</p>
                            <button type="button" onClick={reset} className="mt-3 underline">Show all specimens</button>
                        </div>
                    ) : (
                        <div className="mt-6 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
                            {filtered.map(({ id, taxonomy }) => (
                                <article key={id} className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
                                    <div className="flex aspect-[4/3] flex-col items-center justify-center bg-[#eee8dc]">
                                        <MushroomIcon />
                                        <span className="text-[10px] uppercase tracking-widest text-stone-600">Generic illustration</span>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-semibold">{taxonomy.commonName}</h3>
                                        <p className="mt-1 text-sm italic text-stone-600">{taxonomy.scientificName}</p>
                                        <details className="mt-4 border-t border-stone-200 pt-3 text-sm">
                                            <summary className="cursor-pointer font-medium text-stone-700">View specimen details</summary>
                                            <dl className="mt-3 space-y-2 text-xs">
                                                <div><dt className="font-semibold">Record ID</dt><dd>{id}</dd></div>
                                                <div><dt className="font-semibold">Common name</dt><dd>{taxonomy.commonName}</dd></div>
                                                <div><dt className="font-semibold">Scientific name</dt><dd>{taxonomy.scientificName}</dd></div>
                                                <div><dt className="font-semibold">Collection data</dt><dd>Not supplied — fictional demo record</dd></div>
                                            </dl>
                                        </details>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>
                <section id="about" className="scroll-mt-24 border-t border-stone-200 bg-[#f4f1ec] px-5 py-10">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="text-xl font-semibold">About FungiLib</h2>
                        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-700">A collaborative academic project originally designed to digitize fungal specimen records for the Mycology Laboratory at FACEN–UNA. This portfolio demonstration uses fictional collection records and generic illustrations, not laboratory data or identification photographs.</p>
                        <p className="mt-4 text-sm text-stone-600">Original collaborators: ghost47x, getosito and Saturnalli.</p>
                    </div>
                </section>
            </main>
            <footer className="px-5 py-5 text-center text-xs text-stone-500">FungiLib · Academic project · Portfolio demonstration</footer>
        </div>
    );
}
