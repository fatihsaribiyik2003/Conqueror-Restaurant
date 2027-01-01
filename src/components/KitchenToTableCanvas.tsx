import {
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { HStack } from "@astryxdesign/core/HStack";
import { Text } from "@astryxdesign/core/Text";
import { VStack } from "@astryxdesign/core/VStack";

interface RippleBubble {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface KitchenToTableCanvasProps {
  beforeImageUrl: string;
  afterImageUrl: string;
  beforeLabel: string;
  afterLabel: string;
  caption: string;
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const canvasRatio = w / Math.max(1, h);
  let drawW = w;
  let drawH = h;
  let offsetX = 0;
  let offsetY = 0;

  if (imgRatio > canvasRatio) {
    drawW = h * imgRatio;
    offsetX = (w - drawW) / 2;
  } else {
    drawH = w / imgRatio;
    offsetY = (h - drawH) / 2;
  }

  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Etkileşimli "Mutfaktan Sofraya" Akışkan Dalga Tuvali:
 * İmleç hareketiyle mikro-baloncuklu akışkan mercek üzerinden bitmiş tabağı gösterir,
 * tıklandığında dairesel dalga genişleyerek tüm sahneyi dönüştürür.
 */
export function KitchenToTableCanvas({
  beforeImageUrl,
  afterImageUrl,
  beforeLabel,
  afterLabel,
  caption,
}: KitchenToTableCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const beforeImgRef = useRef<HTMLImageElement | null>(null);
  const afterImgRef = useRef<HTMLImageElement | null>(null);

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 480,
    y: 270,
    active: false,
  });
  const bubblesRef = useRef<RippleBubble[]>([]);
  const waveRef = useRef<{
    active: boolean;
    x: number;
    y: number;
    radius: number;
    maxRadius: number;
  }>({
    active: false,
    x: 480,
    y: 270,
    radius: 0,
    maxRadius: 1200,
  });

  const [isShowingPlatedBase, setIsShowingPlatedBase] =
    useState<boolean>(false);
  const baseModeRef = useRef<boolean>(false);

  useEffect(() => {
    baseModeRef.current = isShowingPlatedBase;
  }, [isShowingPlatedBase]);

  useEffect(() => {
    const imgBefore = new Image();
    imgBefore.crossOrigin = "anonymous";
    imgBefore.src = beforeImageUrl;
    imgBefore.onload = () => {
      beforeImgRef.current = imgBefore;
    };

    const imgAfter = new Image();
    imgAfter.crossOrigin = "anonymous";
    imgAfter.src = afterImageUrl;
    imgAfter.onload = () => {
      afterImgRef.current = imgAfter;
    };
  }, [beforeImageUrl, afterImageUrl]);

  useEffect(() => {
    let rafId = 0;

    const renderFrame = (time: number) => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = window.requestAnimationFrame(renderFrame);
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(320, Math.round(rect.width));
      const targetH = Math.max(180, Math.round(rect.height));
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext("2d");
      const beforeImg = beforeImgRef.current;
      const afterImg = afterImgRef.current;

      if (ctx && beforeImg && afterImg) {
        const baseImg = baseModeRef.current ? afterImg : beforeImg;
        const revealImg = baseModeRef.current ? beforeImg : afterImg;

        ctx.clearRect(0, 0, targetW, targetH);
        drawCoverImage(ctx, baseImg, targetW, targetH);

        // Akışkan dalga maskesi (tıklama dalgası veya imleç merceği + mikro baloncuklar)
        const pointer = pointerRef.current;
        const wave = waveRef.current;
        const bubbles = bubblesRef.current;

        if (wave.active || pointer.active || bubbles.length > 0) {
          ctx.save();
          ctx.beginPath();

          if (wave.active) {
            wave.radius += Math.max(18, wave.maxRadius * 0.045);
            ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
            if (wave.radius >= wave.maxRadius) {
              wave.active = false;
              baseModeRef.current = !baseModeRef.current;
              setIsShowingPlatedBase(baseModeRef.current);
            }
          }

          if (pointer.active) {
            const baseLens = Math.min(targetW, targetH) * 0.22;
            const segments = 36;
            for (let i = 0; i <= segments; i++) {
              const angle = (i / segments) * Math.PI * 2;
              const wobble =
                Math.sin(angle * 4 + time * 0.005) * 9 +
                Math.cos(angle * 3 - time * 0.004) * 6;
              const r = baseLens + wobble;
              const px = pointer.x + Math.cos(angle) * r;
              const py = pointer.y + Math.sin(angle) * r;
              if (i === 0) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            }
            ctx.closePath();
          }

          for (let i = bubbles.length - 1; i >= 0; i--) {
            const b = bubbles[i];
            b.radius += 1.4;
            b.alpha -= 0.025;
            if (b.alpha <= 0 || b.radius >= b.maxRadius) {
              bubbles.splice(i, 1);
              continue;
            }
            ctx.moveTo(b.x + b.radius, b.y);
            ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
          }

          ctx.clip();
          drawCoverImage(ctx, revealImg, targetW, targetH);
          ctx.restore();

          // Fırçalanmış pirinç halka konturu
          if (pointer.active) {
            ctx.save();
            ctx.strokeStyle = "rgba(200, 149, 85, 0.72)";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(
              pointer.x,
              pointer.y,
              Math.min(targetW, targetH) * 0.22,
              0,
              Math.PI * 2
            );
            ctx.stroke();
            ctx.restore();
          }
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const updatePointerFromEvent = (e: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pointerRef.current = { x, y, active: true };

    if (bubblesRef.current.length < 18) {
      bubblesRef.current.push({
        x: x + (Math.random() - 0.5) * 34,
        y: y + (Math.random() - 0.5) * 34,
        radius: 10 + Math.random() * 14,
        maxRadius: 42 + Math.random() * 28,
        alpha: 0.9,
      });
    }
  };

  const triggerFullWave = useCallback((originX?: number, originY?: number) => {
    const canvas = canvasRef.current;
    const w = canvas?.width ?? 960;
    const h = canvas?.height ?? 540;
    const x = originX ?? w / 2;
    const y = originY ?? h / 2;
    const maxRadius = Math.hypot(w, h);

    waveRef.current = {
      active: true,
      x,
      y,
      radius: 24,
      maxRadius,
    };
  }, []);

  return (
    <VStack gap={3}>
      <Card padding={0} elevation="med">
        <AspectRatio ratio={16 / 9} fit="cover">
          <canvas
            ref={canvasRef}
            aria-label="Mutfaktan sofraya etkileşimli dönüşüm tuvali"
            onPointerEnter={updatePointerFromEvent}
            onPointerMove={updatePointerFromEvent}
            onPointerLeave={() => {
              pointerRef.current.active = false;
            }}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              triggerFullWave(e.clientX - rect.left, e.clientY - rect.top);
            }}
          />
        </AspectRatio>
      </Card>

      <HStack gap={3} justify="between" vAlign="center" wrap="wrap">
        <VStack gap={0.5}>
          <Text type="label" weight="semibold" color="accent">
            {isShowingPlatedBase ? afterLabel : beforeLabel}
          </Text>
          <Text type="supporting" color="secondary">
            {caption}
          </Text>
        </VStack>

        <Button
          variant="secondary"
          size="sm"
          label={
            isShowingPlatedBase
              ? "Mutfak Ateşi Sahnesine Dön"
              : "Dalga İle Sofradaki Sunuma Geç"
          }
          onClick={() => triggerFullWave()}
        />
      </HStack>
    </VStack>
  );
}
