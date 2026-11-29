import Image from "next/image";
import type { ProcessedImage } from "../content/images";
import styles from "./project-frame.module.scss";

export default function ProjectFrame({
  image,
  alt,
  projectName,
}: {
  image: ProcessedImage;
  alt: string;
  projectName: string;
}) {
  const source = image.sources.webp.find(
    (candidate) => candidate.width === image.width,
  );

  if (!source) {
    throw new Error(`Missing full-size WebP source for ${projectName}.`);
  }

  return (
    <div className={styles.frame}>
      <div className={styles.browserBar} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <div className={styles.imageViewport}>
        <Image
          className={styles.image}
          src={source.src}
          alt={alt}
          width={image.width}
          height={image.height}
          sizes="(max-width: 736px) 280px, (max-width: 1473px) 38vw, 560px"
          placeholder="blur"
          blurDataURL={image.blurDataURL}
        />
      </div>
    </div>
  );
}
