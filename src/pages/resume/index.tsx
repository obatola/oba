import Head from "next/head";
import { SeoHead } from "@/modules/common/SeoHead";
import { ThemeProvider } from "@/modules/common/ThemeManager";
import { Analytics } from "@vercel/analytics/react"
import { DynamicResumePage } from "@/modules/resume/ResumePage";
import { RESUME } from "@/resumeCopy";

export default function Resume() {
    return (
        <ThemeProvider>
            <Analytics />
            <SeoHead
                title="Resume · Obatola (Oba) Seward-Evans, Frontend Engineer"
                description="Resume of Obatola (Oba) Seward-Evans, a New York-based frontend engineer: experience at Hypha, Cinder, DoorDash, and Shape Security."
                path="/resume"
            />
            <Head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            </Head>
            <main>
                <DynamicResumePage resume={RESUME} />
            </main>
        </ThemeProvider>
    );
}
