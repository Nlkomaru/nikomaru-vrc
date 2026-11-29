import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useState } from "react";
import { BgImage } from "@/components/home/bg-image";
import { HomeHeader } from "@/components/layout/home-header";

export const Route = createFileRoute("/")({
    component: HomePage,
});

function HomePage() {
    const [bgReady, setBgReady] = useState(false);
    const handleBgLoaded = useCallback(() => {
        setBgReady(true);
    }, []);

    return (
        <>
            <BgImage onLoaded={handleBgLoaded} />
            {bgReady ? <HomeHeader /> : null}
        </>
    );
}
