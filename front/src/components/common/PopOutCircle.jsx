function PopOutCircle({ src, alt, size = 280, catScale = 125 }) {
  const imageStyle = { height: `${catScale}%` };
  const imageClass = "absolute bottom-0 left-1/2 max-w-none -translate-x-1/2 object-contain object-bottom";

  return (
    <div
      className="relative mx-auto"
      style={{
        width: size,
        maxWidth: "100%",
        aspectRatio: "1 / 1",
        marginTop: size * ((catScale - 100) / 100),
      }}
    >
      <div className="absolute inset-0 overflow-hidden rounded-full bg-sand">
        <img src={src} alt="" aria-hidden="true" className={imageClass} style={imageStyle} />
      </div>

      <img
        src={src}
        alt={alt}
        className={imageClass}
        style={{ ...imageStyle, clipPath: "inset(-30% -20% 50% -20%)" }}
      />
    </div>
  );
}

export default PopOutCircle;