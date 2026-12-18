
import { useState } from "react";
import type { ChangeEvent } from "react";

import type { ProductConfiguration } from "./types/configurator";

import Header from "./components/Header";
import Tent3D from "./components/Tent3D";
import SizeSelector from "./components/SizeSelector";
import ColorSelector from "./components/ColorSelector";
import LogoUploader from "./components/LogoUploader";
import TextCustomizer from "./components/TextCustomizer";
import WallSelector from "./components/WallSelector";
import QuantitySelector from "./components/QuantitySelector";
import PriceSummary from "./components/PriceSummary";
import DesignEditorComponent from "./components/DesignEditor";

import { sizes, colors } from "./data/config";

import "./App.css";

function App() {
  // 1. Product configuration states
  const [size, setSize] = useState(0);
  const [fabricColor, setFabricColor] = useState(colors[0].value);
  const [logo, setLogo] = useState<string | null>(null);
  const [customText, setCustomText] = useState("");
  const [walls, setWalls] = useState("None");
  const [quantity, setQuantity] = useState(1);
  const [textColor, setTextColor] = useState("#202020");
  const [textPlacement, setTextPlacement] = useState("Front");

  // 2. Selected product details
  const selectedSize = sizes[size];

  const selectedColor = colors.find(
    (color) => color.value === fabricColor
  )?.name;

  // 3. Complete structured configuration
  const configuration: ProductConfiguration = {
    productName: "CanopyCraft Custom Tent",

    size: {
      label: selectedSize.label,
      modelPath: selectedSize.path,
      basePrice: selectedSize.price,
    },

    fabricColor,

    logo,

    customText: {
      value: customText,
      color: textColor,
      placement: textPlacement,
    },

    sideWalls: walls,

    quantity,
  };

  // 4. Pricing calculation
  const wallPrice =
    walls === "None"
      ? 0
      : walls === "1 Wall"
      ? 75
      : walls === "2 Walls"
      ? 140
      : 180;

  const customizationPrice = logo ? 30 : 0;

  const total =
    (selectedSize.price + wallPrice + customizationPrice) *
    quantity;

  // 5. Upload logo
  function uploadLogo(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image file.");
      return;
    }

    if (logo) {
      URL.revokeObjectURL(logo);
    }

    setLogo(URL.createObjectURL(file));
  }

  // 6. Remove logo
  function removeLogo() {
    if (logo) {
      URL.revokeObjectURL(logo);
      setLogo(null);
    }
  }

  // 7. Add to cart
  function handleAddToCart() {
    const cartItem = {
      ...configuration,
      selectedColorName: selectedColor,
      pricing: {
        basePrice: selectedSize.price,
        wallPrice,
        customizationPrice,
        quantity,
        totalPrice: total,
      },
    };

    console.log(
      "Complete Product Configuration:",
      cartItem
    );

    alert(
      `Added to cart successfully!\n\n` +
      `Size: ${selectedSize.label}\n` +
      `Fabric: ${selectedColor}\n` +
      `Quantity: ${quantity}\n` +
      `Total: ₹${total.toLocaleString("en-IN")}`
    );
  }

  // 8. Website UI
  return (
    <div className="app">
      <Header />

      <main className="configurator">

        {/* LEFT SIDE: PRODUCT CUSTOMIZER */}
        <aside className="settings">

          <p className="eyebrow">PRODUCT CUSTOMIZER</p>

          <h2>Design your canopy</h2>

          <p className="muted">
            Create a canopy that represents your brand.
          </p>

          {/* 01. Tent Size */}
          <SizeSelector
            selectedSize={size}
            onSizeChange={setSize}
          />

          {/* 02. Fabric Colour */}
          <ColorSelector
            selectedColor={fabricColor}
            onColorChange={setFabricColor}
          />

          {/* 03. Logo Upload */}
          <LogoUploader
            logo={logo}
            onUpload={uploadLogo}
            onRemove={removeLogo}
          />

          {/* 04. Custom Text */}
          <TextCustomizer
            customText={customText}
            onTextChange={setCustomText}
            textColor={textColor}
            onTextColorChange={setTextColor}
            textPlacement={textPlacement}
            onTextPlacementChange={setTextPlacement}
          />

          {/* 05. Side Walls */}
          <WallSelector
            walls={walls}
            onWallsChange={setWalls}
          />

          {/* 06. Quantity */}
          <QuantitySelector
            quantity={quantity}
            onQuantityChange={setQuantity}
          />

          {/* 07. Price Summary */}
          <PriceSummary
            basePrice={selectedSize.price}
            wallPrice={wallPrice}
            customizationPrice={customizationPrice}
            quantity={quantity}
            total={total}
            onAddToCart={handleAddToCart}
          />

        </aside>

        {/* RIGHT SIDE: PREVIEW */}
        <section className="preview">

          <div className="preview-header">

            <div>
              <p className="eyebrow">LIVE 3D PREVIEW</p>

              <h2>
                {selectedSize.label} Custom Canopy
              </h2>
            </div>

            <span className="live-badge">
              ● Live Preview
            </span>

          </div>

          {/* 3D Tent Preview */}
          <Tent3D
            modelPath={selectedSize.path}
            fabricColor={fabricColor}
            logo={logo}
            customText={customText}
            textColor={textColor}
            textPlacement={textPlacement}
          />

          {/* 2D Design Editor */}
          <DesignEditorComponent  
            logo={logo}
            customText={customText}
            textColor={textColor}
            textPlacement={textPlacement}
            fabricColor={fabricColor}
          />

          <div className="preview-footer">
            <span>↔ Drag to rotate</span>
            <span>Scroll to zoom</span>
          </div>

          {/* Design Summary */}
          <div className="summary">

            <h3>Your design</h3>

            <p>Size: {selectedSize.label}</p>

            <p>Fabric: {selectedColor}</p>

            <p>Side walls: {walls}</p>

            <p>Text: {customText || "Not added"}</p>

            <p>Text colour: {textColor}</p>

            <p>Text placement: {textPlacement}</p>

            <p>Logo: {logo ? "Uploaded" : "Not uploaded"}</p>

            <p>Quantity: {quantity}</p>

            <h3>
              Total: ₹{total.toLocaleString("en-IN")}
            </h3>

          </div>

        </section>

      </main>
    </div>
  );
}

export default App;
