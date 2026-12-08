"use client";

// React
import { useEffect, useRef, useState } from "react";

// Next
import Image from "next/image";

// CSS
import CDCSS from "./CD.module.css";

// Types
import type { CDAlbum } from "@/types/physicalCDs";

// Props Interface
interface CDButtonProps {
    album: CDAlbum;
    buttonPress: (cdAlbum: CDAlbum) => void;
}

const MAX_RETRIES = 5;
const RETRY_DELAY = 2000;

const CDButton = ({ album, buttonPress }: CDButtonProps) => {
    const [retryCount, setRetryCount] = useState(0);
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageFailed, setImageFailed] = useState(false);

    const attempts = useRef(0);
    const retryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Reset whenever the image URL changes
    useEffect(() => {
        attempts.current = 0;

        setRetryCount(0);
        setImageLoaded(false);
        setImageFailed(false);

        if (retryTimer.current) {
            clearTimeout(retryTimer.current);
        }

        return () => {
            if (retryTimer.current) {
                clearTimeout(retryTimer.current);
            }
        };
    }, [album.image_url]);

    // Retry failed image requests
    const handleImageError = () => {
        setImageLoaded(false);

        if (attempts.current < MAX_RETRIES) {
            attempts.current += 1;

            retryTimer.current = setTimeout(() => {
                setRetryCount(attempts.current);
            }, RETRY_DELAY);
        } else {
            setImageFailed(true);
        }
    };

    return (
        <button
            type="button"
            className={CDCSS.albumCard}
            onClick={() => buttonPress(album)}
        >
            <div className={CDCSS.artworkContainer}>
                {album.image_url && !imageFailed ? (
                    <Image
                        key={`${album.image_url}-${retryCount}`}
                        src={album.image_url}
                        alt={`${album.name} album artwork`}
                        className={CDCSS.artwork}
                        fill
                        sizes="(max-width: 768px) 50vw, 25vw"
                        loading="lazy"
                        onLoad={() => setImageLoaded(true)}
                        onError={handleImageError}
                    />
                ) : (
                    <div className={CDCSS.artworkPlaceholder}>
                        <span>No artwork</span>
                    </div>
                )}

                {album.image_url && !imageLoaded && !imageFailed && (
                    <div className={CDCSS.artworkPlaceholder}>
                        <span>Loading...</span>
                    </div>
                )}
            </div>
        </button>
    );
};

export default CDButton;
