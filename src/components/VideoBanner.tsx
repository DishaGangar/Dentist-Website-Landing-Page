import mp4 from "../assets/videoBanner.mp4";

export function VideoBanner() {
  return (
    <div style={{ width: "100%", height: "100vh", overflow: "hidden" }}>
      <video
        src={mp4}
        autoPlay
        muted
        loop
        playsInline
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </div>
  );
}
