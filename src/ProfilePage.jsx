import React, { useState, useEffect } from "react";
import Experience from "./Components-Profilepage/Experience";
import Education from "./Components-Profilepage/Education";

const ProfilePage = () => {

    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {

        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };

        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);

    }, []);

    return (

        <div
            style={{
                width: "100%",
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "flex-start",
                padding: "2rem",
                boxSizing: "border-box",
                background: "#ffffff"
            }}
        >

            <div
                style={{
                    width: "100%",
                    maxWidth: "1200px",
                    display: "flex",
                    flexDirection: isMobile ? "column" : "row",
                    justifyContent: "center",
                    alignItems: isMobile ? "center" : "flex-start",
                    gap: "2rem"
                }}
            >

                <Experience />

                <Education />

            </div>

        </div>

    );
};

export default ProfilePage;