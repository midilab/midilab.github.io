import React from "react";
import clsx from "clsx";
import styles from "./index.module.css";
import ActionButtons from "../ActionButtons";
import { Pattern } from "../Pattern";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";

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
        <p className={styles.subtitle}>{data?.subtitle ?? siteConfig.tagline}</p>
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
