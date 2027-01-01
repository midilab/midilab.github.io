import React from "react";
import MDXComponents from "@theme-original/MDXComponents";
import CodeBlock from "@theme-original/CodeBlock";
import Details from "@theme/Details";
import Tabs from "@theme-original/Tabs";
import TabItem from "@theme-original/TabItem";
import DocCardList from "@theme-original/DocCardList";
import YouTubeEmbed from "../components/YouTube";
import { CardSection } from "../components/Cards";
import ActionButtons from "../components/ActionButtons";
import { Hero } from "../components/Hero";

export default {
  ...MDXComponents,
  table: (props) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
  Details: Details,
  CodeBlock: CodeBlock,
  Tabs: Tabs,
  TabItem: TabItem,
  Admonition: MDXComponents.admonition,
  DocCardList: DocCardList,
  YouTube: YouTubeEmbed,
  CardSection,
  ActionButtons,
  Hero,
};
