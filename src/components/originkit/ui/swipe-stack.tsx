/* eslint-disable */
"use client";

// Originkit — props baked into the default export.
import React, { useState, useEffect, forwardRef, useImperativeHandle } from "react";
import { motion } from "framer-motion";

const RenderTarget = {
  current: () => "preview",
  canvas: "canvas",
  export: "export",
  thumbnail: "thumbnail",
  preview: "preview",
};

const PERSPECTIVE = 1000; // px
const DEPTH_SPACING = 12; // px

const DEFAULT_IMAGES = [
  {
    src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/eec164e9-23f8-4f87-b48a-a208fa806100/w=800",
  },
  {
    src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/859c75ea-953e-489e-be61-91a03a35d700/w=800",
  },
  {
    src: "https://imagedelivery.net/IEUjvl3YUlxY-MrTpOAWDQ/933a7615-f4b6-4eae-8ed1-705fa0e24400/w=800",
  },
];

export interface SwipeCardData {
  id: string | number;
  content: React.ReactNode;
}

export interface SwipeStackHandle {
  cycleNext: () => void;
}

export interface SwipeStackProps {
  cardsData?: SwipeCardData[];
  images?: { src: string }[];
  cardWidth?: number | string;
  cardHeight?: number | string;
  cardRadius?: number;
  swipeThreshold?: number;
  tiltAngle?: number;
  tiltAngleStart?: number;
  xOffset?: number;
  onCardChange?: (activeDataIndex: number) => void;
  transition?: Record<string, unknown>;
  style?: React.CSSProperties;
}

const CardStack = forwardRef<SwipeStackHandle, SwipeStackProps>(function CardStack(
  props: SwipeStackProps,
  ref
) {
  const {
    cardsData,
    images = DEFAULT_IMAGES,
    cardWidth = 320,
    cardHeight = 390,
    cardRadius = 16,
    swipeThreshold = 40,
    tiltAngle = -8,
    tiltAngleStart = 0,
    xOffset = 12,
    onCardChange,
    transition = { type: "spring", stiffness: 320, damping: 28 },
    style,
  } = props;

  const hasCustomCards = Array.isArray(cardsData) && cardsData.length > 0;
  const actualCardCount = hasCustomCards
    ? cardsData.length
    : images.length > 0
    ? images.length
    : 3;

  const [cards, setCards] = useState(() =>
    Array.from({ length: actualCardCount }, (_, i) => ({
      id: hasCustomCards ? cardsData[i].id : i + 1,
      dataIndex: i,
    }))
  );

  const [isPressed, setIsPressed] = useState(false);
  const [shouldReturnToCenter, setShouldReturnToCenter] = useState(false);

  useEffect(() => {
    setCards(
      Array.from({ length: actualCardCount }, (_, i) => ({
        id: hasCustomCards ? cardsData[i].id : i + 1,
        dataIndex: i,
      }))
    );
  }, [actualCardCount, hasCustomCards]);

  const cycleCard = () => {
    setCards((prevCards) => {
      if (prevCards.length <= 1) return prevCards;
      const [topCard, ...restCards] = prevCards;
      const next = [...restCards, topCard];
      if (onCardChange && next.length > 0) {
        onCardChange(next[0].dataIndex);
      }
      return next;
    });
  };

  useImperativeHandle(ref, () => ({
    cycleNext: cycleCard,
  }));

  const handlePointerDown = () => setIsPressed(true);
  const handlePointerUp = () => setIsPressed(false);

  const handleDragEnd = (info: { offset: { x: number; y: number } }) => {
    setIsPressed(false);
    const { offset } = info;
    const distance = Math.sqrt(offset.x * offset.x + offset.y * offset.y);
    if (distance > swipeThreshold) {
      cycleCard();
    } else {
      setShouldReturnToCenter(true);
      setTimeout(() => setShouldReturnToCenter(false), 800);
    }
  };

  const getCardStyle = (index: number) => {
    const totalCards = cards.length;
    const stackOffset = index * 10;
    const scaleValue = 1 - index * 0.04;
    const rotationValue =
      totalCards > 1
        ? tiltAngleStart +
          (index / (totalCards - 1)) * (tiltAngle - tiltAngleStart)
        : tiltAngleStart;
    const xOffsetValue =
      totalCards > 1 ? (index / (totalCards - 1)) * xOffset : 0;
    const depthOffset = index * DEPTH_SPACING;
    const isTopCard = index === 0;
    const shouldReturn = isTopCard && shouldReturnToCenter;

    return {
      zIndex: cards.length - index,
      scale: scaleValue,
      x: shouldReturn ? 0 : xOffsetValue,
      y: shouldReturn ? 0 : -stackOffset,
      rotate: shouldReturn ? 0 : rotationValue,
      z: -depthOffset,
      opacity: Math.max(0.4, 1 - index * 0.18),
    };
  };

  const isCanvas = RenderTarget.current() === RenderTarget.canvas;

  return (
    <div
      style={{
        ...style,
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        perspective: `${PERSPECTIVE}px`,
      }}
    >
      <div
        style={{
          position: "relative",
          width: typeof cardWidth === "number" ? `${cardWidth}px` : cardWidth,
          height:
            typeof cardHeight === "number" ? `${cardHeight}px` : cardHeight,
          maxWidth: "100%",
        }}
      >
        {cards.map((card, index) => {
          const isTopCard = index === 0;
          const cardStyle = getCardStyle(index);
          const customItem = hasCustomCards ? cardsData[card.dataIndex] : null;
          const cardImage = !hasCustomCards ? images[card.dataIndex] : null;

          return (
            <motion.div
              key={card.id}
              drag={isTopCard && !isCanvas}
              dragConstraints={{
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
              }}
              dragElastic={0.65}
              dragMomentum={false}
              dragTransition={{
                bounceStiffness: 300,
                bounceDamping: 22,
              }}
              onMouseDown={isTopCard && !isCanvas ? handlePointerDown : undefined}
              onMouseUp={isTopCard && !isCanvas ? handlePointerUp : undefined}
              onDragEnd={
                isTopCard && !isCanvas
                  ? (_: any, info: any) => handleDragEnd(info)
                  : undefined
              }
              onClick={isTopCard && !isCanvas ? cycleCard : undefined}
              onTap={isTopCard && !isCanvas ? cycleCard : undefined}
              animate={cardStyle}
              transition={{
                x: isCanvas ? { duration: 0 } : transition,
                y: isCanvas ? { duration: 0 } : transition,
                rotate: isCanvas ? { duration: 0 } : transition,
                scale: isCanvas ? { duration: 0 } : transition,
                zIndex: { duration: 0.25, ease: "easeOut" },
                z: { duration: 0.25, ease: "easeOut" },
                opacity: { duration: 0.25 },
              }}
              initial={isCanvas ? cardStyle : false}
              whileDrag={{
                scale: 1.04,
                rotate: tiltAngleStart,
                zIndex: 1000,
              }}
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: `${cardRadius}px`,
                cursor:
                  isTopCard && !isCanvas
                    ? isPressed
                      ? "grabbing"
                      : "grab"
                    : "pointer",
                userSelect: "none",
                touchAction: "none",
              }}
            >
              {customItem ? (
                customItem.content
              ) : (
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: `${cardRadius}px`,
                    backgroundImage: cardImage ? `url(${cardImage.src})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundColor: "rgba(29, 29, 31, 0.8)",
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
});

CardStack.displayName = "Swipe Card Stack";

export default CardStack;
