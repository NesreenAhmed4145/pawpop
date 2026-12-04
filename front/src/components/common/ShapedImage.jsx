function ShapedImage({
  src,
  alt,
  radius = "3rem",
  imageRadius = "2rem",
  padding = "8%",
  aspect = "1 / 1",
  maxWidth = 448,
  bg = "surface",
  fit = "cover",
  children,
}) {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        maxWidth,
        aspectRatio: aspect,
        margin: "0 auto",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          boxSizing: "border-box",
          padding,
          borderRadius: radius,
          backgroundColor: `var(--${bg})`,
        }}
      >
        <img
          src={src}
          alt={alt}
          style={{
            display: "block",
            width: "100%",
            height: "100%",
            objectFit: fit,
            borderRadius: imageRadius,
          }}
        />
      </div>

      {children}
    </div>
  );
}

export default ShapedImage;
