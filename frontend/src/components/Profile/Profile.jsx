import { useLocalStorage } from "@uidotdev/usehooks";
import { useEffect, useState } from "react";

export default function Profile() {
  const [token] = useLocalStorage("token", null);
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!token) return;
    fetch("http://localhost:3042/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((d) => setProfile(d.user))
      .catch(() => {});
  }, [token]);

  return (
    <div
      style={{
        color: "#fff",
        minHeight: "100vh",
        padding: 24,
        background: "#111",
      }}
    >
      <h2>Profile</h2>
      {profile ? (
        <pre>{JSON.stringify(profile, null, 2)}</pre>
      ) : (
        <p>Loading…</p>
      )}
    </div>
  );
}
