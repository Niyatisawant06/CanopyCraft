
import { colors } from "../data/config";

interface ColorSelectorProps {
  selectedColor: string;
  onColorChange: (color: string) => void;
}

function ColorSelector({
  selectedColor,
  onColorChange,
}: ColorSelectorProps) {
  const selectedColorName = colors.find(
    (color) => color.value === selectedColor
  )?.name;

  return (
    <section className="option">
      <h3>02. Fabric colour</h3>

      <div className="color-options">
        {colors.map((color) => (
          <button
            key={color.value}
            title={color.name}
            aria-label={color.name}
            className={
              selectedColor === color.value
                ? "color selected-color"
                : "color"
            }
            style={{ backgroundColor: color.value }}
            onClick={() => onColorChange(color.value)}
          />
        ))}
      </div>

      <p className="muted">
        Selected: {selectedColorName}
      </p>
    </section>
  );
}

export default ColorSelector;
