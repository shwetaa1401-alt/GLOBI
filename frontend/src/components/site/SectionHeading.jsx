export const SectionHeading = ({ overline, title, description, align = "left", invert = false }) => {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const titleColor = invert ? "text-white" : "text-[#0A192F]";
  const descColor = invert ? "text-white/70" : "text-[#333333]";
  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {overline && <div className="overline mb-4">{overline}</div>}
      <h2 className={`font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight ${titleColor} leading-[1.08]`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-6 text-base md:text-lg leading-relaxed ${descColor} max-w-2xl ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
