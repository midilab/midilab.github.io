import React from "react";
import clsx from "clsx";
import styles from "./index.module.css";
import ActionButtons from "../ActionButtons";
import { Pattern } from "../Pattern";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

// names like TB-303 stay on one line
const keepModels = (text) =>
  text.split(/([A-Z]+-\d+)/).map((part, i) => (i % 2 ? <span key={i} className="nowrap">{part}</span> : part));

// beside the text: the product `image`, or a drawn `pattern`.
// with a `tone` the hero takes the first screen, in the colour of the product
export const Hero = ({ data }) => {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header
      data-tone={data?.tone}
      className={clsx(
        styles.hero,
        (data?.image || data?.pattern) && styles.withPicture,
        data?.tone && styles.screen,
      )}
    >
      <div className={styles.text}>
        {data?.kind && <p className={styles.kind}>{data.kind}</p>}
        <h1>{data?.title ?? siteConfig.title}</h1>
        <p className={styles.subtitle}>{keepModels(data?.subtitle ?? siteConfig.tagline)}</p>
        {data?.actions && <ActionButtons actions={data.actions} />}
        {data?.note && <p className={styles.note}>{data.note}</p>}
      </div>
      {data?.image && (
        <img src={data.image} alt={data.imageAlt ?? ""} fetchPriority="high" />
      )}
      {data?.pattern && <Pattern />}
    </header>
  );
};
