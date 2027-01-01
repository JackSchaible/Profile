import type { Metadata } from "next";
import PageShell from "../components/PageShell";
import ChapterHeading from "./components/ChapterHeading";
import ChapterNav from "./components/ChapterNav";
import Figure from "./components/Figure";
import Prose from "./components/Prose";
import StageGallery from "./components/StageGallery";
import { HOMESTEAD_CHAPTER, OPENING_CHAPTER, navChapters } from "./content";
import { CHAPTER_1, OPENING } from "./content/chapters";
import { getMedia } from "./lib/media";
import "./retrospective.css";

export const metadata: Metadata = {
  title: "A boy named Ethan",
  description: OPENING.subtitle,
  alternates: { canonical: "/a-boy-named-ethan" },
  // Draft: remove when the retrospective is approved for publication.
  robots: { index: false, follow: false },
};

export default function Retrospective(): React.ReactElement {
  return (
    <PageShell>
      <ChapterNav chapters={navChapters()} />
      <noscript>
        <style>{`.stages{display:none}.retro .stage[hidden]{display:block!important;margin-top:28px}`}</style>
      </noscript>
      <article className="retro wrap">
        <section
          id={OPENING_CHAPTER.id}
          className="opening"
          aria-labelledby="opening-title"
        >
          <div className="opening-title">
            <h1 id="opening-title">{OPENING.title}</h1>
            <p className="subtitle">{OPENING.subtitle}</p>
          </div>
          <Figure
            className="opening-portrait"
            media={getMedia("portrait")}
            sizes="(max-width: 760px) 88vw, 447px"
            text={OPENING.portraitCaption}
            eager
          />
          <Prose paragraphs={OPENING.paragraphs} />
        </section>

        <section
          id={HOMESTEAD_CHAPTER.id}
          aria-labelledby={`${HOMESTEAD_CHAPTER.id}-title`}
        >
          <ChapterHeading chapter={HOMESTEAD_CHAPTER} />
          <Prose paragraphs={CHAPTER_1.premise} />
          <Figure
            className="exhibit"
            media={getMedia("environment")}
            number="1.1"
            text="The Homestead prototype in Unity: the live-work building on procedurally generated terrain."
            date="c. 2020"
            credit={{ label: "Jack Schaible" }}
          />
          <Prose
            heading={CHAPTER_1.commission.heading}
            paragraphs={CHAPTER_1.commission.paragraphs}
          />
          <Figure
            className="exhibit single"
            media={getMedia("concept")}
            sizes="(max-width: 760px) 88vw, 640px"
            number="1.2"
            text="Original character illustration."
            date="c. 2020"
            credit={{
              label: "Davilade (Fiverr)",
              href: "https://www.fiverr.com/davilade216",
            }}
          />
          <Prose paragraphs={CHAPTER_1.commission.afterIllustration} />
          <Prose {...CHAPTER_1.moving} />
          <Figure
            className="exhibit single model"
            media={getMedia("model")}
            sizes="(max-width: 760px) 88vw, 480px"
            number="1.3"
            text="The first commissioned 3D model."
            date="c. 2020"
            credit={{
              label: "van.jo.bi (Instagram)",
              href: "https://www.instagram.com/van.jo.bi/",
            }}
          />
          <StageGallery
            title="Building a colony"
            intro="The development of Homestead’s live-work building."
            stages={[
              {
                label: "Sketch",
                images: [getMedia("sketchSide"), getMedia("sketchFront")],
                number: "1.4",
                text: "Hand-drawn concept studies: side and front.",
                date: "c. 2020",
              },
              {
                label: "Model",
                images: [getMedia("building")],
                number: "1.5",
                text: "The completed 3D building.",
                date: "c. 2020",
              },
              {
                label: "In the world",
                images: [getMedia("environment")],
                number: "1.6",
                text: "The building on procedural terrain. A Unity script extended its feet to meet the ground.",
                date: "c. 2020",
              },
            ]}
          />
        </section>
      </article>
    </PageShell>
  );
}
