
import { useEffect, useRef } from "react";

import {
  Canvas,
  FabricImage,
  FabricText,
  Polygon,
  Rect,
  Line,
} from "fabric";

interface DesignEditorProps {
  logo: string | null;
  customText: string;
  textColor: string;
  textPlacement: string;
  fabricColor: string;
}

function DesignEditor({
  logo,
  customText,
  textColor,
  textPlacement,
  fabricColor,
}: DesignEditorProps) {
  const canvasElement = useRef<HTMLCanvasElement>(null);
  const canvasInstance = useRef<Canvas | null>(null);

  const logoObject = useRef<FabricImage | null>(null);
  const textObject = useRef<FabricText | null>(null);

  const roofRef = useRef<Polygon | null>(null);
  const panelRef = useRef<Rect | null>(null);
  const valanceRef = useRef<Rect | null>(null);

  // 1. Create canvas and draw canopy
  useEffect(() => {
    if (!canvasElement.current) return;

    const canvas = new Canvas(canvasElement.current, {
      width: 600,
      height: 400,
      backgroundColor: "#f3f4f6",
      preserveObjectStacking: true,
    });

    canvasInstance.current = canvas;

    // Canopy roof
    const roof = new Polygon(
      [
        { x: 70, y: 160 },
        { x: 300, y: 45 },
        { x: 530, y: 160 },
        { x: 490, y: 185 },
        { x: 110, y: 185 },
      ],
      {
        fill: fabricColor,
        stroke: "#a65b18",
        strokeWidth: 3,
        selectable: false,
        evented: false,
      }
    );

    // Front fabric panel
    const frontPanel = new Rect({
      left: 110,
      top: 185,
      width: 380,
      height: 65,
      fill: fabricColor,
      stroke: "#a65b18",
      strokeWidth: 2,
      originX: "left",
      originY: "top",
      selectable: false,
      evented: false,
    });

    // Front valance
    const valance = new Rect({
      left: 110,
      top: 185,
      width: 380,
      height: 15,
      fill: fabricColor,
      stroke: "#a65b18",
      strokeWidth: 1,
      selectable: false,
      evented: false,
    });

    // Left metal leg
    const leftLeg = new Line([125, 250, 125, 370], {
      stroke: "#777777",
      strokeWidth: 10,
      selectable: false,
      evented: false,
    });

    // Right metal leg
    const rightLeg = new Line([475, 250, 475, 370], {
      stroke: "#777777",
      strokeWidth: 10,
      selectable: false,
      evented: false,
    });

    // Save references
    roofRef.current = roof;
    panelRef.current = frontPanel;
    valanceRef.current = valance;

    // Add canopy objects
    canvas.add(roof, frontPanel, leftLeg, rightLeg);

    canvas.requestRenderAll();

    return () => {
      void canvas.dispose();

      canvasInstance.current = null;
      roofRef.current = null;
      panelRef.current = null;
      valanceRef.current = null;
      logoObject.current = null;
      textObject.current = null;
    };
  }, []);

  // 2. Update fabric colour
  useEffect(() => {
    const canvasRef = canvasInstance.current;

    if (!canvasRef) return;

    const editorCanvas: Canvas = canvasRef;

    roofRef.current?.set("fill", fabricColor);
    panelRef.current?.set("fill", fabricColor);
    valanceRef.current?.set("fill", fabricColor);

    editorCanvas.requestRenderAll();
  }, [fabricColor]);

  // 3. Upload and display logo
  useEffect(() => {
    const canvasRef = canvasInstance.current;

    if (!canvasRef) return;

    const editorCanvas: Canvas = canvasRef;
    let cancelled = false;

    async function updateLogo() {
      if (logoObject.current) {
        editorCanvas.remove(logoObject.current);
        logoObject.current = null;
      }

      if (!logo) {
        editorCanvas.requestRenderAll();
        return;
      }

      try {
        const image = await FabricImage.fromURL(logo);

        if (cancelled) return;

        image.scaleToWidth(100);

        image.set({
          left: 250,
          top: 205,
          cornerColor: "#9333ea",
          borderColor: "#9333ea",
          cornerStyle: "circle",
          transparentCorners: false,
        });

        logoObject.current = image;

        editorCanvas.add(image);
        editorCanvas.setActiveObject(image);
        editorCanvas.requestRenderAll();
      } catch (error) {
        console.error("Unable to load logo:", error);
      }
    }

    void updateLogo();

    return () => {
      cancelled = true;
    };
  }, [logo]);

  // 4. Add and update custom text
  useEffect(() => {
    const canvasRef = canvasInstance.current;

    if (!canvasRef) return;

    const editorCanvas: Canvas = canvasRef;

    if (textObject.current) {
      editorCanvas.remove(textObject.current);
      textObject.current = null;
    }

    if (!customText) {
      editorCanvas.requestRenderAll();
      return;
    }

    const positions: Record<
      string,
      { left: number; top: number }
    > = {
      Front: { left: 240, top: 210 },
      Back: { left: 240, top: 110 },
      Left: { left: 125, top: 210 },
      Right: { left: 390, top: 210 },
      Roof: { left: 260, top: 125 },
    };

    const position = positions[textPlacement] || positions.Front;

    const text = new FabricText(customText, {
      left: position.left,
      top: position.top,
      fontSize: 22,
      fill: textColor,
      fontWeight: "bold",
      cornerColor: "#9333ea",
      borderColor: "#9333ea",
      transparentCorners: false,
    });

    textObject.current = text;

    editorCanvas.add(text);
    editorCanvas.setActiveObject(text);
    editorCanvas.requestRenderAll();
  }, [customText, textColor, textPlacement]);

  return (
    <section className="design-editor">
      <h3>2D Design Editor</h3>

      <p className="muted">
        Customize your canopy with your company logo and text.
      </p>

      <div className="editor-canvas">
        <canvas ref={canvasElement} />
      </div>

      <p className="muted">
        Text placement selected: {textPlacement}
      </p>

      <p className="muted">
        Drag and resize your logo or text using the selection handles.
      </p>
    </section>
  );
}

export default DesignEditor;
