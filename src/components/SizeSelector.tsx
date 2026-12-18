
import { sizes } from "../data/config";

interface SizeSelectorProps {
  selectedSize: number;
  onSizeChange: (index: number) => void;
}

function SizeSelector({
  selectedSize,
  onSizeChange,
}: SizeSelectorProps) {
  return (
    <section className="option">
      <h3>01. Select tent size</h3>

      <div className="size-options">
        {sizes.map((item, index) => (
          <button
            key={item.label}
            className={
              selectedSize === index ? "selected" : ""
            }
            onClick={() => onSizeChange(index)}
          >
            {item.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export default SizeSelector;
