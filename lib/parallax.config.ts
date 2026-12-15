/**
 * Central Parallax Configuration
 * Adjust any speed, scale, or horizontal shift factor here without editing components.
 * Negative values move against scroll (background depth); positive values move with scroll.
 * Range guideline: -0.30 to +0.40 for subtle, serious-news pacing.
 */
export const parallaxConfig = {
  hero: {
    backgroundSpeed: -0.25,
    backgroundScaleFrom: 1.0,
    backgroundScaleTo: 1.1,
    outlineTitleSpeed: 0.15,
  },
  sectionDivider: {
    backgroundSpeed: -0.18,
    horizontalTitlePercent: -12, // shifts 12% across scroll range in opposite direction
  },
  storyCluster: {
    frameOneInnerPercent: 7,
    frameTwoInnerPercent: -9,
    frameThreeInnerPercent: 6,
  },
  pullQuote: {
    glyphSpeed: -0.14,
    textOffsetSpeed: 0.03,
  },
  videoAndSlides: {
    thumbnailInnerPercent: 7,
  },
  injuredFigure: {
    scaleFrom: 0.96,
    scaleTo: 1.0,
    durationSec: 0.7,
  },
  timeline: {
    stageImageShiftPercent: 5,
  },
  causeDeck: {
    staggerVerticalOffsetPx: 28,
    staggerDelaySec: 0.08,
  },
  comparisons: {
    backgroundPlateSpeed: -0.14,
    cardSpeeds: [-0.05, 0.05, -0.04, 0.05] as const,
  },
  footer: {
    revealOffsetPercent: 32,
  },
} as const;

export type ParallaxConfig = typeof parallaxConfig;
