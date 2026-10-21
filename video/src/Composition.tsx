import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/**
 * Hero-sfeerclip voor mdstoffering.nl.
 * Vier foto's uit de mediabibliotheek, elk met een langzame zoom (Ken Burns),
 * met overvloeiers ertussen. De laatste overvloeier gaat terug naar foto 1,
 * zodat de clip naadloos loopt op de site. Geen tekst: die staat in de HTML.
 */

export const SCENE = 120; // frames per foto (4 s bij 30 fps)
export const FADE = 30; // overvloeier (1 s)
export const SCENES = ["scene-interieur", "scene-visgraat", "scene-trap", "scene-raam"] as const;
export const TOTAL = SCENES.length * SCENE + FADE; // laatste stuk toont foto 1 opnieuw

const Scene: React.FC<{ file: string; driftX: number }> = ({ file, driftX }) => {
  const frame = useCurrentFrame();
  const length = SCENE + FADE;
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(frame, [0, FADE], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.33, 0, 0.2, 1),
        }),
      }}
    >
      <Img
        src={staticFile(`${file}.jpg`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          scale: String(
            interpolate(frame, [0, length], [1.08, 1], {
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.25, 0.1, 0.25, 1),
            }),
          ),
          translate: `${interpolate(frame, [0, length], [0, driftX], { extrapolateRight: "clamp" })}px 0px`,
        }}
      />
    </AbsoluteFill>
  );
};

export const HeroClip: React.FC = () => {
  const { fps } = useVideoConfig();
  const drift = [-24, 20, -18, 22];
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a1b19" }}>
      {SCENES.map((file, i) => (
        <Sequence key={file} name={file} from={i * SCENE} durationInFrames={SCENE + FADE} premountFor={fps}>
          <Scene file={file} driftX={drift[i]} />
        </Sequence>
      ))}
      {/* Foto 1 nog een keer, zodat het einde naadloos aansluit op het begin */}
      <Sequence name="loop-terug" from={SCENES.length * SCENE} durationInFrames={FADE} premountFor={fps}>
        <Scene file={SCENES[0]} driftX={drift[0]} />
      </Sequence>
    </AbsoluteFill>
  );
};
