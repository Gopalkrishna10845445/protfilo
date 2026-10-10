declare module "liquid-gl" {
  export interface LiquidGLOptions {
    target?: string | HTMLElement | NodeList | HTMLElement[];
    snapshot?: string | HTMLElement;
    resolution?: number;
    engine?: "auto" | "webgpu" | "webgl" | "webgl2";
    zIndex?: number;
    refraction?: number;
    aberration?: number;
    bevelDepth?: number;
    bevelWidth?: number;
    frost?: number;
    shadow?: boolean;
    specular?: boolean;
    reveal?: string;
    tilt?: boolean;
    tiltFactor?: number;
    tiltEase?: number;
    draggable?: boolean;
    interaction?: "none" | "drag" | "ripple";
    interactionStrength?: number;
    interactionRadius?: number;
    interactionViscosity?: number;
    magnify?: number;
    tint?: [number, number, number, number] | null;
    helper?: boolean;
    on?: Record<string, Function>;
  }

  const liquidGL: (options?: LiquidGLOptions) => any;
  export default liquidGL;
}
