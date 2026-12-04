const FALLBACKS = {
  sand: "#eadfd2",
  taupe: "#cdb9a7",
  line: "#eadfd2",
  section: "#f1e9df",
  surface: "#cdb9a7",
};

const SHAPES = {
  left: {
    aspect: 1.05,
    imageScale: 118,
    imageOffset: -0.12,
    points: [[0, 0.08], [1, 0.42], [0.06, 1]],
  },
  right: {
    aspect: 1.0,
    imageScale: 112,
    imageOffset: 0.16,
    points: [[0.78, 0.02], [0, 0.5], [1, 1]],
  },
};

function resolveColor(color) {
  if (/^(#|rgb|hsl|oklch|color\()/i.test(color)) return color;
  return `var(--${color}, ${FALLBACKS[color] || FALLBACKS.sand})`;
}

function lowerChain(pts) {
  const [p0, p1, p2] = [...pts].sort((a, b) => a[0] - b[0]);
  const t = (p1[0] - p0[0]) / (p2[0] - p0[0] || 1);
  const lineY = p0[1] + t * (p2[1] - p0[1]);
  return p1[1] > lineY ? [p0, p1, p2] : [p0, p2];
}

function PopOutTriangle({
  side = "left",
  src,
  alt = "",
  width = 260,
  aspect,
  rounding = 56,
  color = "sand",
  hideBottom = true,
  imageScale,
  imageOffset,
  imageX = 0,
  imageY = 0,
  flip = false,
  className = "",
}) {
  const shape = SHAPES[side] || SHAPES.left;
  const height = Math.round(width * (aspect || shape.aspect));
  const r = Math.max(0, Math.min(rounding, Math.min(width, height) / 4));

  const pts = shape.points.map(([x, y]) => [
    r + x * (width - 2 * r),
    r + y * (height - 2 * r),
  ]);
  const polyPoints = pts.map((p) => p.join(",")).join(" ");

  const fill = resolveColor(color);
  const offset = imageOffset ?? shape.imageOffset;

  const PAD = Math.round(Math.max(width, height) * 1.2);
  const boxW = width + 2 * PAD;
  const boxH = height + 2 * PAD;

  let maskStyle = {};
  if (hideBottom) {
    const chain = lowerChain(pts);
    const first = chain[0];
    const last = chain[chain.length - 1];
    const above = [
      [-PAD, -PAD],
      [width + PAD, -PAD],
      [width + PAD, last[1]],
      ...[...chain].reverse(),
      [-PAD, first[1]],
    ]
      .map((p) => p.join(","))
      .join(" ");

    const svg =
      `<svg xmlns="http://www.w3.org/2000/svg" width="${boxW}" height="${boxH}" ` +
      `viewBox="${-PAD} ${-PAD} ${boxW} ${boxH}">` +
      `<polygon points="${above}" fill="#000"/>` +
      `<polygon points="${polyPoints}" fill="#000" stroke="#000" ` +
      `stroke-width="${r * 2}" stroke-linejoin="round"/>` +
      `</svg>`;
    const url = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

    maskStyle = {
      WebkitMaskImage: url,
      maskImage: url,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskSize: "100% 100%",
      maskSize: "100% 100%",
    };
  }

  return (
    <div className={className} style={{ width, height }}>
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          aria-hidden="true"
          style={{ position: "absolute", inset: 0, overflow: "visible" }}
        >
          <polygon
            points={polyPoints}
            fill={fill}
            stroke={fill}
            strokeWidth={r * 2}
            strokeLinejoin="round"
          />
        </svg>

        <div
          style={{
            position: "absolute",
            left: -PAD,
            top: -PAD,
            width: boxW,
            height: boxH,
            pointerEvents: "none",
            ...maskStyle,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: PAD,
              top: PAD,
              width,
              height,
            }}
          >
            <img
              src={src}
              alt={alt}
              draggable={false}
              style={{
                position: "absolute",
                bottom: 0,
                left: `calc(50% + ${offset * width + imageX}px)`,
                transform: `translate(-50%, ${imageY}px) ${flip ? "scaleX(-1)" : ""}`,
                height: `${imageScale ?? shape.imageScale}%`,
                width: "auto",
                maxWidth: "none",
                objectFit: "contain",
                userSelect: "none",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PopOutTriangle;
