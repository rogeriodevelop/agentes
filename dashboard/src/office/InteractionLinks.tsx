import { extend } from "@pixi/react";
import { Container, Graphics } from "pixi.js";
import { useCallback, useEffect, useState } from "react";
import type { Graphics as PixiGraphics } from "pixi.js";
import { CELL_W, CELL_H, GRID_OFFSET_X, GRID_OFFSET_Y } from "./AgentDesk";
import type { SquadState } from "@/types/state";
import { findAgent } from "@/lib/normalizeState";

extend({ Container, Graphics });

interface InteractionLinksProps {
  state: SquadState;
}

export function InteractionLinks({ state }: InteractionLinksProps) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    let lastTime = performance.now();
    let animFrame: number;
    const animate = (time: number) => {
      if (time - lastTime > 50) {
        setFrame((prev) => (prev + 1) % 20);
        lastTime = time;
      }
      animFrame = requestAnimationFrame(animate);
    };
    animFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animFrame);
  }, []);

  const drawLinks = useCallback(
    (g: PixiGraphics) => {
      g.clear();

      state.agents.forEach((fromAgent) => {
        if ((fromAgent.status === "delivering" || fromAgent.status === "working") && fromAgent.deliverTo) {
          const toAgent = findAgent(state, fromAgent.deliverTo);
          if (!toAgent) return;

          const deskCenterX = CELL_W / 2;
          const deskCenterY = CELL_H / 2;
          const fromX = GRID_OFFSET_X + (fromAgent.desk.col - 1) * CELL_W + deskCenterX;
          const fromY = GRID_OFFSET_Y + (fromAgent.desk.row - 1) * CELL_H + deskCenterY;
          const toX = GRID_OFFSET_X + (toAgent.desk.col - 1) * CELL_W + deskCenterX;
          const toY = GRID_OFFSET_Y + (toAgent.desk.row - 1) * CELL_H + deskCenterY;

          // Draw dashed connecting line to simulate "meeting / communication"
          g.moveTo(fromX, fromY);
          
          const dx = toX - fromX;
          const dy = toY - fromY;
          const distance = Math.hypot(dx, dy);
          const dashLength = 8;
          const gapLength = 8;
          const totalLength = dashLength + gapLength;
          let dt = (frame * 2) % totalLength;

          g.stroke({ color: 0x4ade80, width: 2, alpha: 0.6 });
          
          while (dt < distance) {
            const startRatio = dt / distance;
            const endRatio = Math.min((dt + dashLength) / distance, 1);
            
            g.moveTo(fromX + dx * startRatio, fromY + dy * startRatio);
            g.lineTo(fromX + dx * endRatio, fromY + dy * endRatio);
            
            dt += totalLength;
          }

          // Draw meeting bubbles
          g.circle(fromX, fromY - 40, 10);
          g.fill({ color: 0xffeebb, alpha: 0.9 });
          g.stroke({ color: 0xffaa00, width: 1 });

          g.circle(toX, toY - 40, 10);
          g.fill({ color: 0xffeebb, alpha: 0.9 });
          g.stroke({ color: 0xffaa00, width: 1 });
        }
      });
    },
    [state, frame]
  );

  return (
    <pixiContainer>
      <pixiGraphics draw={drawLinks} />
    </pixiContainer>
  );
}
