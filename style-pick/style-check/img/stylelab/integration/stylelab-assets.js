const SR_ASSET_BASE = new URL("../", import.meta.url).href;

export const SR_ASSETS = Object.freeze({
  baseIdle: `${SR_ASSET_BASE}BASE_01_idle.webp`,
  baseLetsGo: `${SR_ASSET_BASE}BASE_02_letsgo.webp`,
  icons: {
    top: `${SR_ASSET_BASE}icons/ICON_top.svg`,
    bottom: `${SR_ASSET_BASE}icons/ICON_bottom.svg`,
    shoes: `${SR_ASSET_BASE}icons/ICON_shoes.svg`,
    hair: `${SR_ASSET_BASE}icons/ICON_hair.svg`,
    scarf: `${SR_ASSET_BASE}icons/ICON_scarf.svg`
  }
});

export async function preloadStyleLabAssets() {
  const files = [SR_ASSETS.baseIdle, SR_ASSETS.baseLetsGo, ...Object.values(SR_ASSETS.icons)];
  await Promise.all(files.map(src => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = () => reject(new Error(`asset-load-failed:${src}`));
    image.src = src;
  })));
}

export function mountStartCharacter({stage, image, button, liveRegion}) {
  image.src = SR_ASSETS.baseIdle;
  image.alt = "코디를 준비하는 은회색 머리의 50대 남성";
  stage.classList.add("is-ready");

  button.addEventListener("click", () => {
    button.disabled = true;
    stage.classList.remove("is-ready");
    stage.classList.add("is-going");
    image.src = SR_ASSETS.baseLetsGo;
    if (liveRegion) liveRegion.textContent = "실버루키, 렛츠고!";

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      stage.dispatchEvent(new CustomEvent("stylelab:start", {bubbles: true}));
    }, reduced ? 240 : 700);
  }, {once: true});
}
