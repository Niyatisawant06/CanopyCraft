
interface TextCustomizerProps {
  customText: string;
  onTextChange: (text: string) => void;
  textColor: string;
  onTextColorChange: (color: string) => void;
  textPlacement: string;
  onTextPlacementChange: (placement: string) => void;
}

function TextCustomizer({
  customText,
  onTextChange,
  textColor,
  onTextColorChange,
  textPlacement,
  onTextPlacementChange,
}: TextCustomizerProps) {
  const textColors = [
    { name: "Black", value: "#202020" },
    { name: "White", value: "#ffffff" },
    { name: "Red", value: "#dc2626" },
    { name: "Blue", value: "#2563eb" },
  ];

  return (
    <section className="option">
      <h3>04. Custom text</h3>

      <input
        type="text"
        className="text-input"
        value={customText}
        onChange={(event) => onTextChange(event.target.value)}
        placeholder="Enter your company name"
        maxLength={40}
      />

      <p className="muted">
        {customText.length}/40 characters
      </p>

      <h4>Text colour</h4>

      <div className="color-options">
        {textColors.map((color) => (
          <button
            key={color.value}
            type="button"
            title={color.name}
            aria-label={color.name}
            className={
              textColor === color.value
                ? "color selected-color"
                : "color"
            }
            style={{ backgroundColor: color.value }}
            onClick={() => onTextColorChange(color.value)}
          />
        ))}
      </div>

      <h4>Text placement</h4>

      <select
        className="text-input"
        value={textPlacement}
        onChange={(event) =>
          onTextPlacementChange(event.target.value)
        }
      >
        <option value="Front">Front</option>
        <option value="Back">Back</option>
        <option value="Left">Left side</option>
        <option value="Right">Right side</option>
        <option value="Roof">Roof</option>
      </select>
    </section>
  );
}

export default TextCustomizer;
