import React from "react";
import { Composition } from "remotion";
import { UgcVideo, UgcVideoProps } from "./UgcVideo";

const FPS = 30;

const defaultProps: UgcVideoProps = {
  avatarVideoUrl: "",
  brollClips: [],
  captions: ["Native UGC", "Echtes Produkt", "Klarer CTA"],
  brand: "Brand",
  durationInFrames: 900,
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="UgcVideo"
      component={UgcVideo as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={900}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={defaultProps as unknown as Record<string, unknown>}
      // Dauer aus inputProps übernehmen (von der assemble-Route gesetzt).
      calculateMetadata={({ props }) => {
        const d = Number((props as unknown as UgcVideoProps).durationInFrames) || 900;
        return { durationInFrames: d, fps: FPS, width: 1080, height: 1920 };
      }}
    />
  );
};
