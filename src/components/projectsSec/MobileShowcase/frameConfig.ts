// Proportions modeled on iPhone 15/16 Pro (393pt logical width) scaled down to mockup size.
export const FRAME_CONFIG = {
  aspectRatio: "9/19.5",
  width: { base: "270px", sm: "290px", md: "310px" },
  height: { base: "560px", sm: "602px", md: "644px" },

  // Outer titanium shell
  borderRadius: "58px",
  bezelWidth: { base: "7px", sm: "8px", md: "9px" },

  // Inner screen (glass) — always a few px tighter than the shell
  screenRadius: "48px",

  dynamicIsland: {
    width: "104px",
    height: "32px",
    borderRadius: "16px",
    top: "12px",
  },

  homeBar: {
    width: "134px",
    height: "5px",
    borderRadius: "999px",
    bottom: "8px",
  },

  // Physical side controls (purely decorative, absolutely positioned outside the shell)
  sideButtons: {
    action: { top: "108px", height: "26px" }, // left edge, Action Button
    volumeUp: { top: "150px", height: "50px" }, // left edge
    volumeDown: { top: "208px", height: "50px" }, // left edge
    power: { top: "150px", height: "70px" }, // right edge
  },
};
