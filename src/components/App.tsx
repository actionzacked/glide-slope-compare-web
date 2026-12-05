import { useEffect, useMemo, useState } from "react";
import { profileGlides, startingAircraft, type Aircraft } from "./aircraftList";
import { AircraftPanel } from "./AircraftPanel";
import { ProfileCanvas } from "./ProfileCanvas";
import { SettingsPanel } from "./SettingsPanel";
import { shareSiteLink } from "./shareSiteLink";
import { Toolbar, type Panel } from "./Toolbar";

const shareMessageDurationMs = 2000;

export function App() {
  const [openPanel, setOpenPanel] = useState<Panel | null>("aircraft");
  const [playbackShown, setPlaybackShown] = useState(true);
  const [shareMessage, setShareMessage] = useState("");
  const [aircraftList, setAircraftList] =
    useState<Aircraft[]>(startingAircraft);
  const [firstGlide, ...otherGlides] = useMemo(
    () => profileGlides(aircraftList),
    [aircraftList],
  );

  useEffect(() => {
    if (shareMessage === "") return;
    const timer = setTimeout(() => {
      setShareMessage("");
    }, shareMessageDurationMs);
    return () => {
      clearTimeout(timer);
    };
  }, [shareMessage]);

  function share() {
    shareSiteLink().then(
      (result) => {
        if (result === "copied") setShareMessage("Link copied");
      },
      () => {
        setShareMessage("The link could not be shared");
      },
    );
  }

  return (
    <main className="app">
      <div className="profile">
        <div className="profile-header">
          <h1 className="title">Glide Compare</h1>
          <Toolbar
            openPanel={openPanel}
            onTogglePanel={(panel) => {
              setOpenPanel(openPanel === panel ? null : panel);
            }}
            playbackShown={playbackShown}
            onTogglePlayback={() => {
              setPlaybackShown(!playbackShown);
            }}
            onShare={share}
          />
          <p className="share-message" role="status">
            {shareMessage}
          </p>
        </div>
        {/* The profile needs a glide distance to scale to, so it is left out when no aircraft has a result. */}
        {firstGlide === undefined ? null : (
          <ProfileCanvas glides={[firstGlide, ...otherGlides]} />
        )}
      </div>
      {playbackShown ? (
        <section className="playback" aria-label="Playback"></section>
      ) : null}
      {openPanel === "aircraft" ? (
        <AircraftPanel aircraftList={aircraftList} onChange={setAircraftList} />
      ) : null}
      {openPanel === "settings" ? <SettingsPanel onShare={share} /> : null}
    </main>
  );
}
