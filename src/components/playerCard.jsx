import { useState } from "react";
import Skin3D from "./playerSkin.jsx";
import ModCard from "./modCard.jsx";
import playersData from "../assets/data/players.json";

export default function PlayerCard({ playerId }) {
  const player = playersData.find((p) => p.id === playerId);
  if (!player) {
    return (
      <div className="rounded-2xl border border-white/10 bg-gray-900 p-5 text-gray-400">
        Player not found
      </div>
    );
  }

  const {
    nickname,
    name,
    playerSkinImage,
    PlayerSkinAltImage,
    capeUrl,
    mod1,
    mod2,
  } = player;

  const [skynUrl] = useState(
    playerSkinImage && Math.random() < 1 / 5
      ? PlayerSkinAltImage || playerSkinImage
      : playerSkinImage,
  );

  return (
    <div
      className="flex h-full w-full min-w-0 flex-col gap-5 rounded-2xl border border-white/10 bg-gray-900 p-4 text-white shadow-lg transition hover:border-lime-300/20 sm:p-5"
    >
      <div className="flex min-h-[260px] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-br from-gray-800 via-gray-900 to-gray-950 p-3">
        <Skin3D skinUrl={skynUrl} capeUrl={capeUrl} />
      </div>

      <div className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-lime-300/80">Jogador</span>
        <h2 className="mt-1 truncate text-xl font-extrabold tracking-tight sm:text-2xl" title={nickname}>
          {nickname}
        </h2>
        <p className="mt-1 truncate text-sm text-gray-400" title={name}>{name}</p>
      </div>

      <div className="border-t border-white/10 pt-4">
        <div className="mb-3 flex items-center justify-between gap-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-gray-400">Mods em destaque</h3>
          <span className="rounded-full border border-white/10 bg-gray-950 px-2.5 py-1 text-[10px] font-semibold text-gray-400">
            {[mod1, mod2].filter(Boolean).length} {[mod1, mod2].filter(Boolean).length === 1 ? "mod" : "mods"}
          </span>
        </div>
        <div className="grid min-w-0 grid-cols-1 gap-2">
          {mod1 && <ModCard modId={mod1} previewOnClick />}
          {mod2 && <ModCard modId={mod2} previewOnClick />}
        </div>
      </div>
    </div>
  );
}
