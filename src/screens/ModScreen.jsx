import { useState, useMemo } from "react";
import { Search, Package, X, Blocks } from "lucide-react";
import ModCard from "../components/modCard.jsx";
import modList from "../assets/data/mods.json";

export default function ModScreen() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showClientOnly, setShowClientOnly] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedTag, setSelectedTag] = useState("");
  const mods = Array.isArray(modList?.mods) ? modList.mods : [];
  const categories = [...new Set(mods.map((mod) => mod.category).filter(Boolean))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const tags = [...new Set(mods.flatMap((mod) => mod.tags || []))].sort((a, b) => a.localeCompare(b, "pt-BR"));

  const filteredMods = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return mods.filter((mod) => {
      if (showClientOnly && mod?.environment !== "client_only") return false;
      if (selectedCategory && mod?.category !== selectedCategory) return false;
      if (selectedTag && !mod?.tags?.includes(selectedTag)) return false;
      const name = (mod?.name || "").toLowerCase();
      const id = (mod?.id || "").toLowerCase();
      const version = (mod?.version || "").toLowerCase();
      const searchableTags = (mod?.tags || []).join(" ").toLowerCase();

      return !query || name.includes(query) || id.includes(query) || version.includes(query) || searchableTags.includes(query);
    });
  }, [mods, searchTerm, showClientOnly, selectedCategory, selectedTag]);

  return (
    <main className="min-h-[calc(100vh-68px)] bg-gray-950 px-4 py-8 text-white sm:px-6 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <section className="mb-6 rounded-3xl border border-lime-300/15 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950 p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                <Blocks className="h-4 w-4" /> Catálogo CashMine
              </div>
              <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Mods do servidor</h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-400">
                Consulte versões e explore addons, dependências e compatibilidades relacionados.
              </p>
            </div>
            <div className="flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold sm:self-auto">
              <Package className="h-4 w-4 text-lime-300" />
              <span>{showClientOnly ? `${filteredMods.length} mods só de cliente` : searchTerm.trim() ? `${filteredMods.length} de ${mods.length} mods` : `${mods.length} mods cadastrados`}</span>
            </div>
          </div>
        </section>

        <div className="relative mb-6 max-w-xl">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar por nome, ID ou versão..."
            className="w-full rounded-xl border border-white/10 bg-gray-900 py-3 pl-11 pr-10 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-lime-300/50 focus:ring-2 focus:ring-lime-300/10"
          />
          {searchTerm && (
            <button type="button" onClick={() => setSearchTerm("")} title="Limpar busca" className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-gray-400 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowClientOnly((current) => !current)}
            aria-pressed={showClientOnly}
            className={`rounded-xl border px-4 py-2 text-sm font-semibold transition ${showClientOnly ? "border-amber-300/40 bg-amber-300/10 text-amber-200" : "border-white/10 bg-gray-900 text-gray-300 hover:border-white/20 hover:text-white"}`}
          >
            {showClientOnly ? "Exibindo mods só de cliente" : "Ver mods só de cliente"}
          </button>
          {showClientOnly && <p className="text-xs text-gray-400">Não instale estes mods no servidor dedicado. A lista inclui apenas os identificados como exclusivos do cliente.</p>}
          <label className="sr-only" htmlFor="mod-category">Filtrar por tipo</label>
          <select id="mod-category" value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="rounded-xl border border-white/10 bg-gray-900 px-4 py-2 text-sm text-gray-200 outline-none focus:border-lime-300/50">
            <option value="">Todos os tipos</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
          <label className="sr-only" htmlFor="mod-tag">Filtrar por tag</label>
          <select id="mod-tag" value={selectedTag} onChange={(event) => setSelectedTag(event.target.value)} className="rounded-xl border border-white/10 bg-gray-900 px-4 py-2 text-sm text-gray-200 outline-none focus:border-lime-300/50">
            <option value="">Todas as tags</option>
            {tags.map((tag) => <option key={tag} value={tag}>{tag}</option>)}
          </select>
          {(selectedCategory || selectedTag || showClientOnly) && <button type="button" onClick={() => { setSelectedCategory(""); setSelectedTag(""); setShowClientOnly(false); }} className="rounded-xl px-3 py-2 text-sm text-gray-400 transition hover:text-white">Limpar filtros</button>}
        </div>

        {filteredMods.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-gray-900 p-10 text-center text-sm text-gray-400">
            Nenhum mod encontrado para “{searchTerm}”.
          </div>
        ) : (
          <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMods.map((mod, index) => <ModCard key={`${mod.id}-${index}`} modId={mod.id} />)}
          </div>
        )}
      </div>
    </main>
  );
}
