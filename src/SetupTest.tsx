import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Short clip that proves the render pipeline works. Replace with real scenes.
export const SetupTest = () => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 149], [1, 1.12]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#14110f", color: "#f2e9dc", alignItems: "center", justifyContent: "center", fontFamily: "sans-serif" }}>
      <div style={{ fontSize: 160, fontWeight: 800, transform: `scale(${scale})` }}>POV ZERO</div>
      <div style={{ fontSize: 48, marginTop: 40 }}>Frame {frame}</div>
    </AbsoluteFill>
  );
};
