
interface PriceSummaryProps {
  basePrice: number;
  wallPrice: number;
  customizationPrice: number;
  quantity: number;
  total: number;
  onAddToCart: () => void;
}

function PriceSummary({
  basePrice,
  wallPrice,
  customizationPrice,
  quantity,
  total,
  onAddToCart,
}: PriceSummaryProps) {
  return (
    <div className="price-box">
      <h3>Price Summary</h3>

      <div className="price-row">
        <span>Base price</span>
        <span>₹{basePrice.toLocaleString("en-IN")}</span>
      </div>

      <div className="price-row">
        <span>Side walls</span>
        <span>₹{wallPrice.toLocaleString("en-IN")}</span>
      </div>

      <div className="price-row">
        <span>Customization</span>
        <span>₹{customizationPrice.toLocaleString("en-IN")}</span>
      </div>

      <div className="price-row">
        <span>Quantity</span>
        <span>{quantity}</span>
      </div>

      <hr />

      <h2>
        ₹{total.toLocaleString("en-IN")}
      </h2>

      <p>Estimated total price</p>

      <button type="button" onClick={onAddToCart}>
        Add to Cart →
      </button>
    </div>
  );
}

export default PriceSummary;
