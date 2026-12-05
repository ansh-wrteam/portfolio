import Footer from "@/components/Footer";
import Nav from "@/components/Nav";
import SmoothScrolling from "@/components/SmoothScrolling";
import "@/styles/globals.scss";  // Ensure this is your global SCSS import
import type { AppProps } from "next/app";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Loader from "@/components/Loader";
import { asset } from "@/utils/asset";

export default function App({ Component, pageProps }: AppProps) {
    const router = useRouter();
    const scrollPositions = useRef<{ [key: string]: number }>({});
    // Replay the loader on every page change (not only on the first visit): bumping the key remounts it.
    const [loaderRun, setLoaderRun] = useState(0);
    useEffect(() => {
        const pathOf = (u: string) => u.split("#")[0].split("?")[0];
        const onStart = (url: string) => {
            if (pathOf(url) !== pathOf(router.asPath)) setLoaderRun((r) => r + 1);
        };
        router.events.on("routeChangeStart", onStart);
        return () => router.events.off("routeChangeStart", onStart);
    }, [router.events, router.asPath]);

    // Scroll position management
    useEffect(() => {
        const saveScrollPosition = (url: string) => {
            scrollPositions.current[url] = window.scrollY;
        };

        const restoreScrollPosition = (url: string) => {
            const savedPosition = scrollPositions.current[url] || 0;
            window.scrollTo(0, savedPosition);
        };

        router.events.on("routeChangeStart", saveScrollPosition);
        router.events.on("routeChangeComplete", restoreScrollPosition);

        return () => {
            router.events.off("routeChangeStart", saveScrollPosition);
            router.events.off("routeChangeComplete", restoreScrollPosition);
        };
    }, [router.events]);

    return (
        <>
            <Head>
                <link rel="icon" type="image/png" sizes="192x192" href={asset("/images/favicon.png?v=2")} />
                <link rel="icon" href={asset("/favicon.ico?v=2")} sizes="32x32" />
                <link rel="apple-touch-icon" href={asset("/images/apple-touch-icon.png")} />
                <meta
                    name="description"
                    content="Ansh Gor is a graphic and UI/UX designer from Bhuj, Gujarat, creating brand identities, social media creatives, motion graphics, and user-friendly interfaces with Photoshop, After Effects, and Figma."
                />
                <meta name="author" content="Ansh Gor" />
                <meta property="og:title" content="Ansh Gor | UI / UX Designer" />
                <meta
                    property="og:description"
                    content="Discover my graphic and UI/UX design portfolio: branding, social media, motion graphics, and user-centered interfaces."
                />
                <meta property="og:type" content="website" />
            </Head>

            <Loader key={loaderRun} />
            <AnimatePresence mode="wait">
                <motion.div key={router.asPath}>
                    <SmoothScrolling>
                        <Nav />
                        <motion.main
                            key="main-content"
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}  // Fade out the main content on exit
                            transition={{ duration: 0, ease: [0.22, 1, 0.36, 1] }}
                        >
                            <Component {...pageProps} />
                        </motion.main>
                        <Footer />
                    </SmoothScrolling>
                </motion.div>
            </AnimatePresence>
        </>
    );
}