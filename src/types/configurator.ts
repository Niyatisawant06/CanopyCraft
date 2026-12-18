
export interface ProductConfiguration {
  productName: string;

  size: {
    label: string;
    modelPath: string;
    basePrice: number;
  };

  fabricColor: string;

  logo: string | null;

  customText: {
    value: string;
    color: string;
    placement: string;
  };

  sideWalls: string;

  quantity: number;
}

export interface PriceBreakdown {
  basePrice: number;
  wallPrice: number;
  customizationPrice: number;
  quantity: number;
  totalPrice: number;
}
