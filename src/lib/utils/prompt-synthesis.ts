import { ProductMaterial, ProductLighting, ProductPerspective } from "../types/studio";

export interface SynthesizeProductOptions {
  material?: ProductMaterial | string;
  lighting?: ProductLighting | string;
  perspective?: ProductPerspective | string;
}

const MATERIAL_DIRECTIVES: Record<string, string> = {
  "Brushed Titanium":
    "crafted from precision-milled grade 5 brushed titanium with fine anisotropic specular reflections and chamfered edges",
  "Matte Ceramic":
    "constructed with seamless matte-finished technical ceramic, ultra-smooth non-reflective tactile surface",
  "Smoked Obsidian Glass":
    "featuring optical smoked obsidian glass with dark semi-translucent refraction and polished dark bevels",
  "Anodized Aerospace Aluminum":
    "engineered from bead-blasted satin anodized aerospace-grade aluminum with precise CNC tolerance seams",
  "Organic Bio-Composite":
    "formed using sustainable bio-composite molded resin with subtle organic speckled micro-textures",
  "Walnut & Brass":
    "accented with oiled black walnut hardwood grain paired with satin brushed brass hardware",
};

const LIGHTING_DIRECTIVES: Record<string, string> = {
  "Rim Noir":
    "commercial studio lighting with high-contrast rim lighting, deep obsidian shadows, and dramatic silhouette edge glow",
  "Studio Softbox":
    "clean shadowless commercial product photography lighting with diffused dual overhead softbox illumination",
  "Dramatic Horizon Rim":
    "directional golden horizon rim lighting casting warm architectural linear shadows",
  "Cyber Neon Glow":
    "dual-tone chromatic cyber accent lighting with precision cyan and amber ambient reflections",
  "Dusk Ambient":
    "cool diffuse overcast daylight studio environment with soft neutral gradient reflections",
};

const PERSPECTIVE_DIRECTIVES: Record<string, string> = {
  "Hero Front 3/4":
    "hero front 3/4 commercial product perspective, centered framing, 85mm prime lens depth of field",
  "Isometric Overhead":
    "technical isometric elevated overhead perspective, 45-degree angle, architectural studio staging",
  "Macro Detail":
    "extreme macro close-up detail showcasing tactile material texture, parting lines, and precision mechanical switches",
  "Profile Silhouette":
    "clean side profile elevation perspective against a deep matte obsidian studio cyclorama",
};

/**
 * Synthesizes natural language product concept prompts with industrial design directives
 */
export function synthesizeProductPrompt(
  rawPrompt: string,
  options: SynthesizeProductOptions
): string {
  const mat = options.material ? MATERIAL_DIRECTIVES[options.material] || options.material : "";
  const light = options.lighting ? LIGHTING_DIRECTIVES[options.lighting] || options.lighting : "";
  const pers = options.perspective ? PERSPECTIVE_DIRECTIVES[options.perspective] || options.perspective : "";

  const components = [
    rawPrompt.trim(),
    "industrial design concept",
    mat,
    pers,
    light,
    "ultra-clean obsidian studio cyclorama, 8k resolution, octane render aesthetic, award-winning industrial design showcase",
  ].filter(Boolean);

  return components.join(", ").replace(/,\s+,/g, ", ");
}
