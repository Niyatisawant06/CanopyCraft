
interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (value: number) => void;
}

function QuantitySelector({
  quantity,
  onQuantityChange,
}: QuantitySelectorProps) {
  return (
    <section className="option">
      <h3>06. Quantity</h3>

      <input
        type="number"
        className="text-input"
        min="1"
        max="99"
        value={quantity}
        onChange={(event) => {
          const value = Number(event.target.value);
          onQuantityChange(Math.max(1, Math.min(99, value || 1)));
        }}
      />
    </section>
  );
}

export default QuantitySelector;
