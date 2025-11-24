import { useEffect, useRef } from "react";
import HanziWriter from "hanzi-writer";

interface StrokeOrderProps {
  character: string;
}

export default function StrokeOrder({ character }: StrokeOrderProps) {
  const writerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous writer
    if (writerRef.current) {
      writerRef.current = null;
      containerRef.current.innerHTML = '';
    }

    try {
      // Create new HanziWriter instance
      writerRef.current = HanziWriter.create(containerRef.current, character, {
        width: 200,
        height: 200,
        padding: 10,
        strokeColor: '#9b87f5',
        radicalColor: '#7E69AB',
        outlineColor: '#D3D3D3',
        showCharacter: true,
        showOutline: true,
        showHintAfterMisses: 3,
        strokeAnimationSpeed: 2,
        delayBetweenStrokes: 200,
        onLoadCharDataError: (error) => {
          // Handle characters not in HanziWriter database
          console.warn(`Character "${character}" not found in stroke order database:`, error);
          if (containerRef.current) {
            containerRef.current.innerHTML = `
              <div style="width: 200px; height: 200px; display: flex; align-items: center; justify-content: center; background: hsl(var(--muted)); border-radius: 8px;">
                <div style="text-align: center; padding: 20px;">
                  <div style="font-size: 48px; margin-bottom: 8px;">${character}</div>
                  <div style="font-size: 12px; color: hsl(var(--muted-foreground));">Stroke data unavailable</div>
                </div>
              </div>
            `;
          }
        }
      });

      // Start animation loop
      const animateStrokes = () => {
        writerRef.current?.animateCharacter({
          onComplete: () => {
            setTimeout(() => {
              animateStrokes();
            }, 2000);
          }
        });
      };

      // Start first animation after a short delay
      setTimeout(() => {
        animateStrokes();
      }, 500);

    } catch (error) {
      console.error("Error loading stroke order:", error);
      // Display character even if stroke order fails
      if (containerRef.current) {
        containerRef.current.innerHTML = `
          <div style="width: 200px; height: 200px; display: flex; align-items: center; justify-content: center; background: hsl(var(--muted)); border-radius: 8px;">
            <div style="text-align: center; padding: 20px;">
              <div style="font-size: 48px; margin-bottom: 8px;">${character}</div>
              <div style="font-size: 12px; color: hsl(var(--muted-foreground));">Stroke data unavailable</div>
            </div>
          </div>
        `;
      }
    }

    return () => {
      if (writerRef.current) {
        writerRef.current = null;
      }
    };
  }, [character]);

  return (
    <div className="flex flex-col items-center space-y-2">
      <div 
        ref={containerRef} 
        className="stroke-order-container bg-background rounded-lg border border-border"
      />
      <p className="text-xs text-muted-foreground">Stroke order animation</p>
    </div>
  );
}
