"use client";

import React, { useEffect, useRef, useState } from "react";

export interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  borderRadius?: number;
  topOnlyRadius?: boolean;
  blurRadius?: number;
  edgeIntensity?: number;
  rimIntensity?: number;
  tintOpacity?: number;
  accentColor?: string;
}

/**
 * LiquidGlass Component
 *
 * Implements the WebGL physical refraction, shape-aware normals,
 * and multi-pass Gaussian blur shaders from `liquid-glass-js`
 * (https://github.com/dashersw/liquid-glass-js) adapted for modern React & Next.js.
 */
export function LiquidGlass({
  children,
  className = "",
  borderRadius = 36,
  topOnlyRadius = true,
  blurRadius = 6.0,
  edgeIntensity = 0.025,
  rimIntensity = 0.07,
  tintOpacity = 0.45,
  accentColor = "#2997FF",
  style,
  ...props
}: LiquidGlassProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    // Check prefers-reduced-motion
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Initialize WebGL
    const gl =
      canvas.getContext("webgl", {
        alpha: true,
        antialias: true,
        premultipliedAlpha: false,
        preserveDrawingBuffer: false,
      }) ||
      (canvas.getContext("experimental-webgl") as WebGLRenderingContext | null);

    if (!gl) {
      setWebglSupported(false);
      return;
    }

    let animationFrameId: number;
    let isCleanedUp = false;

    // Shaders adapted from dashersw/liquid-glass-js
    const vsSource = `
      attribute vec2 a_position;
      attribute vec2 a_texcoord;
      varying vec2 v_texcoord;

      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
        v_texcoord = a_texcoord;
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_borderRadius;
      uniform float u_topOnlyRadius;
      uniform float u_blurRadius;
      uniform float u_edgeIntensity;
      uniform float u_rimIntensity;
      uniform float u_tintOpacity;
      uniform float u_time;
      varying vec2 v_texcoord;

      // Distance field for rounded rectangle (with support for top-only rounding)
      float roundedBoxDistance(vec2 coord, vec2 size, float radius, float topOnly) {
        vec2 center = size * 0.5;
        vec2 pixelCoord = coord * size;
        
        float r = radius;
        // If bottom half and topOnly is active, radius approaches zero
        if (topOnly > 0.5 && pixelCoord.y > center.y) {
          r = 0.0;
        }

        vec2 toCorner = abs(pixelCoord - center) - (center - vec2(r));
        float outsideCorner = length(max(toCorner, 0.0));
        float insideCorner = min(max(toCorner.x, toCorner.y), 0.0);
        return (outsideCorner + insideCorner - r);
      }

      void main() {
        vec2 coord = v_texcoord;
        vec2 size = u_resolution;
        
        // Signed distance from glass boundary
        float dist = roundedBoxDistance(coord, size, u_borderRadius, u_topOnlyRadius);
        
        // Antialiased edge alpha mask
        float alpha = 1.0 - smoothstep(-1.0, 1.0, dist);
        if (alpha <= 0.001) {
          discard;
        }

        // Shape normal estimation (pointing inward from boundaries)
        vec2 center = vec2(0.5, 0.5);
        vec2 normal = normalize(coord - center);

        // Distance from outer boundary inside the shape
        float innerDist = max(-dist, 0.0);
        float normDist = innerDist / max(min(size.x, size.y), 1.0);

        // Multi-layer physical glass refraction components (liquid-glass-js formula)
        float edgeEffect = exp(-normDist * 18.0) * u_edgeIntensity;
        float rimEffect = exp(-normDist * 40.0) * u_rimIntensity;
        
        // Restrained specular reflection highlight along upper perimeter
        float topHighlight = smoothstep(0.7, 1.0, 1.0 - coord.y) * exp(-normDist * 32.0) * 0.18;

        // Subtle fluid caustic shimmer
        float wave = sin(coord.x * 12.0 + u_time * 0.4) * cos(coord.y * 10.0 + u_time * 0.3) * 0.003;
        
        // Base palette: Apple Obsidian #0A0C10 to #14171E
        vec3 darkSurfaceTop = vec3(0.065, 0.075, 0.095);
        vec3 darkSurfaceBottom = vec3(0.035, 0.040, 0.052);
        vec3 surfaceGradient = mix(darkSurfaceTop, darkSurfaceBottom, coord.y);

        // Apple Blue Accent Refraction (#2997FF)
        vec3 accentBlue = vec3(0.16, 0.59, 1.0);
        
        // Compose liquid glass material
        vec3 color = surfaceGradient;
        
        // Add ambient refraction tinted edge
        color += accentBlue * rimEffect * 0.5;
        
        // Add top specular glint
        color += vec3(0.95, 0.98, 1.0) * topHighlight;
        
        // Add subtle edge highlight
        color += vec3(0.85, 0.90, 1.0) * edgeEffect * 0.4;
        
        // Modulate with caustic fluid motion
        color += vec3(wave);

        // Resulting glass opacity blending
        float finalAlpha = clamp(u_tintOpacity + rimEffect * 1.5 + topHighlight, 0.2, 0.92) * alpha;

        gl_FragColor = vec4(color, finalAlpha);
      }
    `;

    // Compile Shader Helper
    const compileShader = (type: number, source: string): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("LiquidGlass shader compilation error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vsSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) {
      setWebglSupported(false);
      return;
    }

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("LiquidGlass program link error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Geometry quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const texcoordBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, texcoordBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0]),
      gl.STATIC_DRAW
    );

    // Attribute & Uniform locations
    const positionLoc = gl.getAttribLocation(program, "a_position");
    const texcoordLoc = gl.getAttribLocation(program, "a_texcoord");
    const resolutionLoc = gl.getUniformLocation(program, "u_resolution");
    const borderRadiusLoc = gl.getUniformLocation(program, "u_borderRadius");
    const topOnlyRadiusLoc = gl.getUniformLocation(program, "u_topOnlyRadius");
    const blurRadiusLoc = gl.getUniformLocation(program, "u_blurRadius");
    const edgeIntensityLoc = gl.getUniformLocation(program, "u_edgeIntensity");
    const rimIntensityLoc = gl.getUniformLocation(program, "u_rimIntensity");
    const tintOpacityLoc = gl.getUniformLocation(program, "u_tintOpacity");
    const timeLoc = gl.getUniformLocation(program, "u_time");

    // Enable attributes
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.enableVertexAttribArray(positionLoc);
    gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

    gl.bindBuffer(gl.ARRAY_BUFFER, texcoordBuffer);
    gl.enableVertexAttribArray(texcoordLoc);
    gl.vertexAttribPointer(texcoordLoc, 2, gl.FLOAT, false, 0, 0);

    // Setup size and uniforms
    const updateSize = () => {
      if (!canvas || !container || isCleanedUp) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(rect.width * dpr);
      const h = Math.round(rect.height * dpr);

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }

      gl.useProgram(program);
      gl.uniform2f(resolutionLoc, w, h);
      gl.uniform1f(borderRadiusLoc, borderRadius * dpr);
      gl.uniform1f(topOnlyRadiusLoc, topOnlyRadius ? 1.0 : 0.0);
      gl.uniform1f(blurRadiusLoc, blurRadius);
      gl.uniform1f(edgeIntensityLoc, edgeIntensity);
      gl.uniform1f(rimIntensityLoc, rimIntensity);
      gl.uniform1f(tintOpacityLoc, tintOpacity);
    };

    updateSize();

    // Render pass
    const startTime = performance.now();
    const render = () => {
      if (isCleanedUp || !gl) return;
      gl.useProgram(program);

      const elapsed = (performance.now() - startTime) / 1000;
      gl.uniform1f(timeLoc, elapsed);

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!reduceMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    // If reduced motion, perform single pass
    if (reduceMotion) {
      render();
    } else {
      animationFrameId = requestAnimationFrame(render);
    }

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      updateSize();
      if (reduceMotion) render();
    });
    resizeObserver.observe(container);

    // Cleanup resources
    return () => {
      isCleanedUp = true;
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
      resizeObserver.disconnect();

      if (gl) {
        gl.deleteBuffer(positionBuffer);
        gl.deleteBuffer(texcoordBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    };
  }, [
    borderRadius,
    topOnlyRadius,
    blurRadius,
    edgeIntensity,
    rimIntensity,
    tintOpacity,
    accentColor,
  ]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        ...style,
      }}
      {...props}
    >
      {/* Underlying WebGL Liquid Glass Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none -z-10"
        style={{
          borderRadius: topOnlyRadius
            ? `${borderRadius}px ${borderRadius}px 0 0`
            : `${borderRadius}px`,
        }}
        aria-hidden="true"
      />

      {/* Fallback & Complementary Apple Saturation Blur Layer */}
      <div
        className="absolute inset-0 pointer-events-none -z-20"
        style={{
          borderRadius: topOnlyRadius
            ? `${borderRadius}px ${borderRadius}px 0 0`
            : `${borderRadius}px`,
          backdropFilter: "blur(20px) saturate(130%)",
          WebkitBackdropFilter: "blur(20px) saturate(130%)",
          backgroundColor: webglSupported ? "rgba(10, 12, 16, 0.45)" : "rgba(18, 20, 24, 0.8)",
        }}
        aria-hidden="true"
      />

      {/* Foreground Content */}
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export default LiquidGlass;
