"use client";
import { useState } from "react";
import { driveImageUrl, isPlaceholderDriveId } from "@/lib/drive";

/** Drive image with graceful fallback to the local placeholder. */
export default function ProductImage({
  imageDriveIds, fallbackImage, alt, className = "",
}: { imageDriveIds: string[]; fallbackImage: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const id = imageDriveIds?.[0];
  const src = !failed && !isPlaceholderDriveId(id) ? driveImageUrl(id) : fallbackImage;
  // Plain <img>: Drive thumbnail URLs + onError fallback are simpler than next/image here.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={className} />;
}
