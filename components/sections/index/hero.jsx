import { useState } from "react";
import { TypeAnimation } from "react-type-animation";

import Section from "../../structure/section";
import Container from "../../structure/container";

import space from "../../utils/spacing.util";

import Icon from "../../utils/icon.util";

import HeroBg from "../../blocks/hero.bg/bg-color-1";

import hero from "../../../styles/sections/index/hero.module.scss";
import button from "../../../styles/blocks/button.module.scss";

import content from "../../../content/index/hero.json";

// import resume from "../../../public/img/resume.pdf";

/**
 * TO DO LIST
 *
 * - Create a typog.modules.scss
 *   Load this module onto every component, and use predefined typography classes to keep typography consistent
 *
 * - space.modules.scss
 *   Load this module onto every component, and use predefined spacial classes to keep geometry consistent
 */

export default function Hero() {
  const [typingStatus, setTypingStatus] = useState("Initializing");

  return (
    <Section classProp={`${hero.section}`}>
      <Container spacing={"VerticalXXXL"}>
        <TypeAnimation
          className={`${hero.preHeader}`}
          sequence={[
            content.intro.startDelay,
            () => {
              setTypingStatus("typing");
            },
            content.intro.start,
            () => {
              setTypingStatus("typed");
            },
            content.intro.deleteDelay,
            () => {
              setTypingStatus("deleting");
            },
            content.intro.mid,
            ()=>{
              setTypingStatus("typed");
            },
            content.intro.deleteDelay,
            () => {
              setTypingStatus("deleting");
            },
            content.intro.end,
            () => {
              setTypingStatus("deleted");
            },
            content.intro.restartDelay,
          ]}
          speed={content.intro.speed}
          deletionSpeed={content.intro.deletionSpeed}
          wrapper={content.intro.wrapper}
          repeat={Infinity}
        />
        <section>
          <h1 className={hero.header}>{content.header.name}</h1>
          <h1 className={`${hero.header} ${hero.primaryDim}`}>
            {content.header.usp}
          </h1>
        </section>
        <section>
          <p
            className={`${hero.primaryBright} subtitle ${space([
              "verticalLrg",
            ])}`}
          >
            {content.paragraph}
          </p>
        </section>
        <section>
          <a href={content.buttons.primary.url} target="_blank" rel="me noopener noreferrer">
            <button className={`button ${button.primary}`}>
              {content.buttons.primary.title} <i className="fa-solid fa-location-arrow"></i>
            </button>
          </a>
            {/* <button  className={`button ${button.secondary} leaveSite`}
            onClick={()=>window.open(content.buttons.tertiary.url, "_black")}
            >{content.buttons.tertiary.title}</button> */}
           <a href="/img/vansh kumar resume.pdf" target="_blank" rel="noopener noreferrer"> <button  className={`button ${button.secondary}`}
            >{content.buttons.tertiary.title} <i className="fa-solid fa-location-arrow"></i></button></a>
          <a href={content.buttons.content.url} target="_blank" rel="me noopener noreferrer"> <button className={`button ${button.secondary}`}
            >{content.buttons.content.title} <i className="fa-brands fa-instagram"></i></button></a>
        </section>
      </Container>
      <HeroBg theme="bg-color-1" />
    </Section>
  );
}
