import Image from "next/image";
import Container from "@/components/ui/Container";
import VideoBackground from "@/components/sections/VideoBackground";

type Props = {
  title: string;
  text?: string;
  image?: string;
  /** CSS object-position for the photo, e.g. "50% 40%" to frame a higher area. */
  imagePosition?: string;
  /** Looping muted background video shown instead of the photo (the photo becomes its poster). */
  video?: { src: string; pauseLabel: string; playLabel: string };
};

/** Banner at the top of every inner page: photo (or video) under a soft dark overlay, white text. */
export default function PageHero({ title, text, image = "/images/heroes/production.jpg", imagePosition, video }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-ink pb-20 pt-40 text-white md:pb-28 md:pt-48">
      {video ? (
        <VideoBackground
          sources={[video.src]}
          poster={image}
          pauseLabel={video.pauseLabel}
          playLabel={video.playLabel}
        />
      ) : (
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
        />
      )}
      <div className="absolute inset-0 bg-black/45" aria-hidden />
      <Container className="relative">
        <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-tight md:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">{text}</p>}
      </Container>
    </section>
  );
}
