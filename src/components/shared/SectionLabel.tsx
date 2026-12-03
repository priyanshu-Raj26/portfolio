import { Fragment } from "react";
import styles from "./section-label.module.scss";

export default function SectionLabel({
  id,
  number,
  name,
  title,
  payoff
}: {
  id: string;
  number: string;
  name: string;
  title: string;
  payoff: string;
}) {
  return (
    <div className={styles.sectionIntro}>
      <p className={styles.sectionLabel} data-reveal-label>
        <span data-scramble="enter" data-scramble-text>
          {number}
        </span>{" "}
        <span data-scramble="enter" data-scramble-text>
          / {name}
        </span>
      </p>
      <h2
        id={id}
        className={styles.sectionTitle}
        data-reveal-heading
      >
        {title.split(" ").map((word, index) => (
          <Fragment key={`${word}-${index}`}>
            {index > 0 ? " " : null}
            <span data-reveal-title-word>{word}</span>
          </Fragment>
        ))}{" "}
        <em data-reveal-payoff>{payoff}</em>
      </h2>
    </div>
  );
}

export { styles as sectionLabelStyles };
