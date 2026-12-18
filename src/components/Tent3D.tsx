
import { Canvas } from "@react-three/fiber";

import {
  OrbitControls,
  Stage,
  useGLTF,
} from "@react-three/drei";

import {
  Suspense,
  useEffect,
  useMemo,
  useState,
} from "react";

import * as THREE from "three";

interface TentModelProps {
  modelPath: string;
  fabricColor: string;
  logo: string | null;
  customText: string;
  textColor: string;
  textPlacement: string;
}

function TentModel({
  modelPath,
  fabricColor,
  logo,
  customText,
  textColor,
  textPlacement,
}: TentModelProps) {
  const { scene } = useGLTF(modelPath);

  const [designTexture, setDesignTexture] =
    useState<THREE.CanvasTexture | null>(null);

  // 1. Create design texture
  useEffect(() => {
    const canvas = document.createElement("canvas");

    canvas.width = 1024;
    canvas.height = 1024;

    const context = canvas.getContext("2d");

    if (!context) return;

    let cancelled = false;

    // Draw fabric background
    context.fillStyle = fabricColor;
    context.fillRect(0, 0, 1024, 1024);

    // Text and logo positions
    const positions: Record<
      string,
      { x: number; y: number }
    > = {
      Front: { x: 512, y: 760 },
      Back: { x: 512, y: 250 },
      Left: { x: 180, y: 520 },
      Right: { x: 840, y: 520 },
      Roof: { x: 512, y: 480 },
    };

    const position =
      positions[textPlacement] || positions.Front;

    // Draw company text
    if (customText) {
      context.fillStyle = textColor;
      context.font = "bold 65px Arial";
      context.textAlign = "center";
      context.textBaseline = "middle";

      context.fillText(
        customText,
        position.x,
        position.y,
        850
      );
    }

    // Create texture
    const texture = new THREE.CanvasTexture(canvas);

    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;

    setDesignTexture(texture);

    // Draw company logo
    if (logo) {
      const image = new Image();

      image.onload = () => {
        if (cancelled) return;

        const maxWidth = 300;
        const maxHeight = 200;

        const scale = Math.min(
          maxWidth / image.width,
          maxHeight / image.height,
          1
        );

        const width = image.width * scale;
        const height = image.height * scale;

        context.drawImage(
          image,
          position.x - width / 2,
          position.y - height - 30,
          width,
          height
        );

        texture.needsUpdate = true;
      };

      image.onerror = () => {
        console.error("Unable to load logo texture.");
      };

      image.src = logo;
    }

    return () => {
      cancelled = true;
      texture.dispose();
    };
  }, [
    fabricColor,
    logo,
    customText,
    textColor,
    textPlacement,
  ]);

  // 2. Update 3D model materials
  const model = useMemo(() => {
    const cloned = scene.clone(true);

    cloned.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      const updatedMaterials = materials.map(
        (original) => {
          const material = original.clone();

          const name = material.name.toLowerCase();

          const isFabric =
            name.includes("fabric") ||
            name.includes("canopy") ||
            name.includes("roof") ||
            name.includes("inner");

          if (isFabric) {
            if (
              "color" in material &&
              material.color instanceof THREE.Color
            ) {
              material.color.set(
                designTexture ? "#ffffff" : fabricColor
              );
            }

            if (designTexture) {
              material.map = designTexture;
              material.transparent = false;
              material.alphaTest = 0;
              material.needsUpdate = true;
            }
          }

          return material;
        }
      );

      object.material = Array.isArray(object.material)
        ? updatedMaterials
        : updatedMaterials[0];
    });

    return cloned;
  }, [scene, fabricColor, designTexture]);

  return <primitive object={model} />;
}

// 3. Main 3D preview
interface Tent3DProps {
  modelPath: string;
  fabricColor: string;
  logo: string | null;
  customText: string;
  textColor: string;
  textPlacement: string;
}

export default function Tent3D({
  modelPath,
  fabricColor,
  logo,
  customText,
  textColor,
  textPlacement,
}: Tent3DProps) {
  return (
    <div className="tent-canvas">
      <Canvas
        camera={{
          position: [5, 4, 7],
          fov: 40,
        }}
      >
        <Suspense fallback={null}>
          <Stage
            environment="city"
            intensity={0.7}
            adjustCamera={false}
          >
            <TentModel
              modelPath={modelPath}
              fabricColor={fabricColor}
              logo={logo}
              customText={customText}
              textColor={textColor}
              textPlacement={textPlacement}
            />
          </Stage>
        </Suspense>

        <OrbitControls
          makeDefault
          minDistance={4}
          maxDistance={15}
        />
      </Canvas>
    </div>
  );
}
