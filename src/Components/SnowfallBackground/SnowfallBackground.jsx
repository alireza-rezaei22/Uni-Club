"use client";

import { useGlobalStore } from "@/store/useGlobalStore";
import { useEffect } from "react";
import Snowfall from "react-snowfall";

export default function SnowfallBackground({ isActive }) {
    const setIsSnowFallActive = useGlobalStore(state => state.setIsSnowFallActive)
    useEffect(() => {
        setIsSnowFallActive(isActive)
    }, [])
    return (
        <>
            {isActive ? (
                <Snowfall color="#dee4fd" snowflakeCount={150} style={{ position: "fixed", width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 9999 }} />
            ) : null}
        </>
    )
}