"use client";
import { Pause, Play } from "lucide-react";
import { setMotionPreference, useMotionPreference } from "./motionPreference";

export default function MotionToggle() {
  const preference = useMotionPreference();
  const enabled = preference === "on";
  return <button
    className="motion-toggle"
    type="button"
    aria-label={enabled ? "Pause portfolio animations" : "Enable portfolio animations"}
    aria-pressed={enabled}
    title={enabled ? "Pause animations" : "Enable animations"}
    onClick={() => setMotionPreference(enabled ? "off" : "on")}
  >
    {enabled ? <Pause size={15} strokeWidth={1.8}/> : <Play size={15} strokeWidth={1.8}/>}
    <span>Motion {enabled ? "on" : "off"}</span>
  </button>;
}
