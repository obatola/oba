import React, { useId, useState } from "react";
import { homeCopy, IExperience } from "@/homeCopy";
import { clsx } from "clsx";
import { GoldenLink } from "../common/GoldenLinks";
import styles from "../../styles/ProfessionalExperience.module.css";
import { Spacer, SPACER_SIZE } from "../common/Spacer";
import { TechnologiesPanel } from "../common/TechnologiesPanel";
import { HOME_PAGE_ANCHORS } from "@/constants/homeConstants";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";
import { ICON_SIZE } from "@/contants";

export const ProfessionalExperienceSection = () => (
    <section className="home-section" id={HOME_PAGE_ANCHORS.work}>
        <h2>{homeCopy.professionalExperience.title}</h2>
        <ExperienceAccordion />
    </section>
);

const ExperienceAccordion = () => {
    const [activeEntry, setActiveEntry] = useState<number | null>(0);

    const entryClicked = (index: number) => () => {
        setActiveEntry(activeEntry === index ? null : index);
    };

    const content = homeCopy.professionalExperience.experienceArr.map(
        (exp: IExperience, i) => (
            <ExperienceAccordionEntry
                key={exp.companyName}
                experience={exp}
                isActive={activeEntry === i}
                onEntryClick={entryClicked(i)}
            />
        )
    );

    // WAI-ARIA accordion pattern: Up/Down move between headers (wrapping), Home/End jump to the ends
    const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        const headers = Array.from(
            event.currentTarget.querySelectorAll<HTMLButtonElement>("button[aria-expanded]")
        );
        const current = headers.indexOf(document.activeElement as HTMLButtonElement);
        if (current === -1) return;

        let next: number;
        switch (event.key) {
            case "ArrowDown":
                next = (current + 1) % headers.length;
                break;
            case "ArrowUp":
                next = (current - 1 + headers.length) % headers.length;
                break;
            case "Home":
                next = 0;
                break;
            case "End":
                next = headers.length - 1;
                break;
            default:
                return;
        }
        event.preventDefault();
        headers[next].focus();
    };

    return (
        <div className={styles.accordionWrapper} onKeyDown={onKeyDown}>
            {content}
        </div>
    );
};

interface IExperienceAccordionEntryProps {
    experience: IExperience;
    isActive: boolean;
    onEntryClick: () => void;
}

const ExperienceAccordionEntry = ({
    experience: exp,
    isActive,
    onEntryClick,
}: IExperienceAccordionEntryProps) => {
    const id = useId();
    const headerId = `${id}-header`;
    const panelId = `${id}-panel`;

    return (
        <div className={styles.accordionEntry}>
            <h3 className={styles.accordionHeading}>
                <button
                    type="button"
                    id={headerId}
                    className={styles.accordionHeader}
                    onClick={onEntryClick}
                    aria-expanded={isActive}
                    aria-controls={panelId}
                >
                    <span className={styles.accordionTitle}>
                        <span>
                            {exp.position}&nbsp;
                            <span className={styles.companySpan}>
                                @&nbsp;
                                <GoldenLink href={exp.companyURL} disableLink>
                                    {exp.companyName}
                                </GoldenLink>
                            </span>
                        </span>
                        <span className={styles.dateSpan}>
                            <span>{exp.startDate}</span>
                            <span className={styles.dateDash}> - </span>
                            <span>{exp.endDate || "Present"}</span>
                        </span>
                    </span>
                    <span className={styles.openCloseIconContainer} aria-hidden="true">
                        {isActive ? (
                            <AiOutlineMinus size={ICON_SIZE.tiny} />
                        ) : (
                            <AiOutlinePlus size={ICON_SIZE.tiny} />
                        )}
                    </span>
                </button>
            </h3>
            <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                aria-hidden={!isActive}
                className={clsx(styles.accordionPanel, {
                    [styles.accordionPanelOpen]: isActive,
                })}
            >
                <div className={styles.accordionPanelInner}>
                    <div className={styles.accordionContent}>
                        {exp.content}
                        <Spacer bottom={SPACER_SIZE.medium} />
                        <TechnologiesPanel technologies={exp.tech} />
                    </div>
                </div>
            </div>
        </div>
    );
};
