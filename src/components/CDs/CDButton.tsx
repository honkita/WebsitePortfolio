"use client";

import { useState } from "react";

// CSS
import CDCSS from "./CD.module.css";

// Types
import type { CDAlbum } from "@/types/physicalCDs";

// Props Interface
interface CDButtonProps {
    album: CDAlbum;
    buttonPress: (cdAlbum: CDAlbum) => void;
}

const CDButton = ({ album, buttonPress }: CDButtonProps) => {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    return (
        <button
            type="button"
            className={CDCSS.albumCard}
            onClick={() => buttonPress(album)}
        >
            <div className={CDCSS.artworkContainer}>
                {album.image_url && !imageFailed ? (
                    <img
                        key={album.image_url}
                        src={album.image_url}
                        alt={`${album.name} album artwork`}
                        className={CDCSS.artwork}
                        loading="eager"
                        onLoad={() => setImageLoaded(true)}
                        onError={() => setImageFailed(true)}
                        style={{
                            opacity: imageLoaded ? 1 : 0
                        }}
                    />
                ) : (
                    <div className={CDCSS.artworkPlaceholder}>
                        <span>No artwork</span>
                    </div>
                )}

                {!imageLoaded && !imageFailed && album.image_url && (
                    <div className={CDCSS.artworkPlaceholder}>
                        <span>Loading...</span>
                    </div>
                )}
            </div>
        </button>
    );
};

export default CDButton;
