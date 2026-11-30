import { HOME_PAGE_ANCHORS } from "@/constants/homeConstants";
import { homeCopy } from "@/homeCopy";
import React from "react";
import styles from "../../styles/IntroSection.module.css";

export const IntroSection = () => (
    <section id={HOME_PAGE_ANCHORS.about} className={styles.sectionWrapper}>
        <p className={styles.text}>{homeCopy.intro.greeting}</p>
        <div className={styles.titleContainer}>
            <h1 className={styles.title}>
                {/* Keep each word (e.g. "Seward-Evans") intact so lines only break between words */}
                {homeCopy.intro.name.split(" ").map((word, i) => (
                    <React.Fragment key={word}>
                        {i > 0 && " "}
                        <span className={styles.noWrap}>{word}</span>
                    </React.Fragment>
                ))}
            </h1>
            <p className={styles.subTitle}>{homeCopy.intro.subtitle}</p>
        </div>
        <p className={styles.text}>{homeCopy.intro.description}</p>
    </section>
);
