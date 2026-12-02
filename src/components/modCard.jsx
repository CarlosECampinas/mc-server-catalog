import { useEffect, useState } from "react";
import modList from "../assets/data/mods.json";

export default function ModCard({ modId, previewOnClick = false }) {
  const [showAddons, setShowAddons] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const mod = modList.mods.find((m) => m.id === modId);
  const modName = mod ? mod.name : "Unknown Mod";
  const modlogoUrl = mod ? mod.modLogoUrl : "";

  // Resolve os IDs dos addons para os respectivos mods do catálogo.
  const validAddons = Array.isArray(mod?.addons)
    ? mod.addons
        .map((addonId) => modList.mods.find((item) => item.id === addonId))
        .filter(Boolean)
    : [];
  const validDependencies = Array.isArray(mod?.dependencies)
    ? mod.dependencies
        .map((dependencyId) => modList.mods.find((item) => item.id === dependencyId))
        .filter(Boolean)
    : [];
  const relatedMods = mod
    ? modList.mods.filter((item) => item.addons?.includes(mod.id))
    : [];
  const requiredBy = mod
    ? modList.mods.filter((item) => item.dependencies?.includes(mod.id))
    : [];

  const hasRelatedMods =
    validAddons.length > 0 ||
    validDependencies.length > 0 ||
    relatedMods.length > 0 ||
    requiredBy.length > 0;

  function scrollToMod(targetId) {
    setShowAddons(false);
    window.setTimeout(() => {
      document.getElementById(`mod-${targetId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }, 0);
  }

  useEffect(() => {
    if (!showAddons && !showDetails) return;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setShowAddons(false);
        setShowDetails(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [showAddons, showDetails]);

  return (
    <div
      id={`mod-${modId}`}
      className="flex h-full w-full flex-col rounded-xl border border-white/10 bg-gray-900 p-3 text-white shadow-sm transition hover:border-lime-300/20 sm:p-4"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
        {/* Logo responsiva com tamanho controlado */}
        {previewOnClick ? (
          <button
            type="button"
            onClick={() => setShowDetails(true)}
            aria-label={`Ver detalhes de ${modName}`}
            className="flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-gray-950 p-1.5 transition hover:border-lime-300/40 sm:h-20 sm:w-20"
          >
            {modlogoUrl ? (
              <img src={modlogoUrl} alt={modName} className="h-full w-full object-contain" loading="lazy" />
            ) : (
              <span className="text-xs font-bold text-gray-400">MOD</span>
            )}
          </button>
        ) : (
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/5 bg-gray-950 p-1.5 sm:h-20 sm:w-20">
            {modlogoUrl ? (
              <img src={modlogoUrl} alt={modName} className="h-full w-full object-contain" loading="lazy" />
            ) : (
              <span className="text-xs font-bold text-gray-400">MOD</span>
            )}
          </div>
        )}

        {/* Informações e botão condicional */}
        <div className="flex min-w-0 flex-1 flex-col justify-center text-left">
          {previewOnClick ? (
            <button type="button" onClick={() => setShowDetails(true)} className="group block min-w-0 cursor-pointer text-left">
              <h3 title={modName} className="truncate text-base font-bold transition-colors group-hover:text-lime-300 sm:text-lg">{modName}</h3>
              <h4 className="truncate text-xs text-gray-500 sm:text-sm">V: {mod ? mod.version : "Unknown"}</h4>
            </button>
          ) : (
            <div className="block min-w-0">
              <h3 title={modName} className="truncate text-base font-bold sm:text-lg">{modName}</h3>
              <h4 className="truncate text-xs text-gray-500 sm:text-sm">V: {mod ? mod.version : "Unknown"}</h4>
            </div>
          )}
          {mod?.category && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-full border border-lime-300/20 bg-lime-300/10 px-2 py-0.5 text-[10px] font-semibold text-lime-200">{mod.category}</span>
              {(mod.tags || []).filter((tag) => tag.toLowerCase() !== mod.category.toLowerCase()).slice(0, 2).map((tag) => (
                <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] text-gray-300">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </div>

      {hasRelatedMods && (
        <button
          type="button"
          onClick={() => setShowAddons(true)}
          className="mt-3 min-h-9 w-full cursor-pointer rounded-lg border border-lime-300/20 bg-lime-300/10 px-3 py-2 text-xs font-semibold text-lime-200 transition hover:bg-lime-300/20 sm:text-sm"
        >
          Ver mais
        </button>
      )}

      {showDetails && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm" onClick={() => setShowDetails(false)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`mod-details-title-${modId}`}
            className="w-full max-w-md rounded-2xl border border-white/10 bg-gray-900 p-6 text-center text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-5 flex h-32 w-32 items-center justify-center rounded-2xl border border-white/10 bg-gray-950 p-4 sm:h-40 sm:w-40">
              {modlogoUrl ? (
                <img src={modlogoUrl} alt={modName} className="h-full w-full object-contain" />
              ) : (
                <span className="text-sm font-bold text-gray-400">MOD</span>
              )}
            </div>
            <h2 id={`mod-details-title-${modId}`} className="text-xl font-bold">{modName}</h2>
            <p className="mt-2 text-sm text-gray-400">Versão {mod ? mod.version : "desconhecida"}</p>
            <div className="mt-6 flex justify-center">
              <button type="button" onClick={() => setShowDetails(false)} className="rounded-lg border border-white/10 bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-200 transition hover:bg-gray-700">
                Fechar
              </button>
            </div>
          </section>
        </div>
      )}

      {showAddons && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-gray-950/80 p-4 backdrop-blur-sm"
          onClick={() => setShowAddons(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby={`related-title-${modId}`}
            className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/10 bg-gray-900 p-5 text-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 id={`related-title-${modId}`} className="text-lg font-bold">
                Mods relacionados a {modName}
              </h2>
              <button
                type="button"
                onClick={() => setShowAddons(false)}
                aria-label="Fechar modal"
                className="rounded px-2 py-1 text-gray-300 hover:bg-gray-700 hover:text-white"
              >
                ✕
              </button>
            </div>

            {validAddons.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-2 text-sm font-semibold text-gray-300">Addons</h3>
                <div className="flex flex-col gap-2">
                  {validAddons.map((addon) => (
                    <button
                      type="button"
                      key={addon.id}
                      onClick={() => scrollToMod(addon.id)}
                      className="rounded-lg border border-white/5 bg-gray-800 px-3 py-2 text-left text-lime-200 transition hover:bg-gray-700 hover:underline"
                    >
                      {addon.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {validDependencies.length > 0 && (
              <div className="mb-4">
                <h3 className="mb-2 text-sm font-semibold text-gray-300">Dependências</h3>
                <div className="flex flex-col gap-2">
                  {validDependencies.map((dependency) => (
                    <button
                      type="button"
                      key={dependency.id}
                      onClick={() => scrollToMod(dependency.id)}
                      className="rounded-lg border border-white/5 bg-gray-800 px-3 py-2 text-left text-lime-200 transition hover:bg-gray-700 hover:underline"
                    >
                      {dependency.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {relatedMods.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-300">Mods que se relacionam com este</h3>
                <div className="flex flex-col gap-2">
                  {relatedMods.map((related) => (
                    <button
                      type="button"
                      key={related.id}
                      onClick={() => scrollToMod(related.id)}
                      className="rounded-lg border border-white/5 bg-gray-800 px-3 py-2 text-left text-lime-200 transition hover:bg-gray-700 hover:underline"
                    >
                      {related.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {requiredBy.length > 0 && (
              <div>
                <h3 className="mb-2 text-sm font-semibold text-gray-300">Dependência de</h3>
                <div className="flex flex-col gap-2">
                  {requiredBy.map((dependent) => (
                    <button
                      type="button"
                      key={dependent.id}
                      onClick={() => scrollToMod(dependent.id)}
                      className="rounded-lg border border-white/5 bg-gray-800 px-3 py-2 text-left text-lime-200 transition hover:bg-gray-700 hover:underline"
                    >
                      {dependent.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
