"use client";

import Head from "next/head";
import Layout from "../Components/UI/Layout";
import FAQs from "../Components/UI/FAQs";
import Contact from "../Components/Contact";
import HexagonContent from "../Components/HexagonLanding/HexagonContent";
import PhotoGallerySection from "../Components/HexagonLanding/PhotoGallerySection";
import CC from "../Components/CC";
import Gallery from "../Components/Gallery";
import AboutUs from "../Components/AboutUs";
import GameSection from "../Components/GameSection";
import { useScrollProgress } from "../Components/HexagonLanding/hooks/useScrollProgress";

export default function Home() {
  const { scrollProgress } = useScrollProgress();

  return (
    <>
      <Head>
        <title>Team Vibhav</title>
        <meta
          name="description"
          content="Team Vibhav is the Departmental team of Electronics & Communication Engineering Department which works for Nimbus-Annual Technical Festival of National Institute of Technology, Hamirpur"
        />
        <meta
          name="keywords"
          content="Projects, Events, Workshops, Our Team, Our Work, Alumni"
        />
        <link rel="icon" href="/favicon.ico?" />
      </Head>

      <main>
        <Layout>
          <div className="flex flex-col">
            {/* New Hexagon Landing Section */}
            <HexagonContent />

            {/* Photo Gallery with 3D Hexagons */}
            <PhotoGallerySection scrollProgress={scrollProgress} />

            {/* Rest of the sections */}
            <section className="bg-gray-900">
              <AboutUs />
              <Gallery />
              <CC />
              <GameSection />
              <FAQs />
              <Contact />
            </section>
          </div>
        </Layout>
      </main>
    </>
  );
}

