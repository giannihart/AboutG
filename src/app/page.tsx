import Image from "next/image";
import { HiOutlineMail } from "react-icons/hi";
import { BackToTop } from "./back-to-top";
import { PastWorkToggle } from "./past-work-toggle";
import {
  categories,
  contact,
  funFacts,
  header,
  interests,
  type Entry,
  type HoverImage,
} from "@/data/content";

function HeaderIcon({ label }: { label: string }) {
  if (label === "Email") {
    return <HiOutlineMail aria-hidden="true" />;
  }

  if (label === "LinkedIn") {
    return <span className="header-icon-mask header-icon-linkedin" />;
  }

  return <span className="header-icon-mask header-icon-github" />;
}

function HoverCallout({ image }: { image: HoverImage }) {
  return (
    <span
      className={
        image.side === "left"
          ? "school-callout school-callout-left"
          : "school-callout"
      }
    >
      <svg className="school-arrow" viewBox="0 0 92 36" aria-hidden="true">
        <path
          d="M3 24 C 18 26, 27 8, 43 12 S 64 28, 78 16"
          pathLength="1"
        />
        <path d="M70 9 L84 16 L69 23" pathLength="1" />
      </svg>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
      />
    </span>
  );
}

function EntryArticle({ entry }: { entry: Entry }) {
  return (
    <article
      key={`${entry.title}${entry.link?.label ?? ""}${entry.after ?? ""}${entry.meta ?? ""}`}
    >
      <p className="text-[14px] font-medium leading-[1.55] text-white">
        {entry.link?.hoverImage ? (
          <span className="school-hover" tabIndex={0}>
            <span>
              {entry.title}
              <a
                href={entry.link.href}
                className="site-link"
                {...(entry.link.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {entry.link.label}
              </a>
              {entry.after}
            </span>
            <HoverCallout image={entry.link.hoverImage} />
          </span>
        ) : entry.hoverImage ? (
          <span
            className={
              entry.title.length > 40
                ? "school-hover school-hover-wrap"
                : "school-hover"
            }
            tabIndex={0}
          >
            <span>{entry.title}</span>
            <HoverCallout image={entry.hoverImage} />
          </span>
        ) : (
          <>
            {entry.title}
            {entry.link ? (
              <a
                href={entry.link.href}
                className="site-link"
                {...(entry.link.external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {entry.link.label}
              </a>
            ) : null}
            {entry.after}
          </>
        )}
      </p>
      {entry.meta ? (
        <p className="text-[14px] leading-[1.55] text-[#9a9a9a]">{entry.meta}</p>
      ) : null}
      {entry.note ? (
        <p className="mt-1 text-[14px] leading-[1.55] text-[#9a9a9a]">
          {entry.note}
        </p>
      ) : null}
    </article>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[560px] px-[24px] pt-[72px] pb-[80px]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-[20px] font-semibold leading-[1.55] text-white">
            {header.name}
          </h1>
          <p className="mt-1 text-[14px] leading-[1.55] text-[#8a8a8a]">
            {header.location}
          </p>
        </div>
        <div className="header-icons">
          {contact.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="header-icon"
              aria-label={link.label}
              {...(link.external
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <HeaderIcon label={link.label} />
            </a>
          ))}
        </div>
      </div>

      {categories.map((category) => {
        const visibleEntries = category.entries.filter((entry) => !entry.pastWork);
        const pastEntries = category.entries.filter((entry) => entry.pastWork);

        return (
          <section key={category.title} className="mt-[56px]">
            <h2 className="text-[14px] font-normal leading-[1.55] text-[#8a8a8a]">
              {category.title}
            </h2>
            <div className="mt-4 flex flex-col gap-[26px]">
              {visibleEntries.map((entry) => (
                <EntryArticle
                  key={`${entry.title}${entry.link?.label ?? ""}${entry.after ?? ""}${entry.meta ?? ""}`}
                  entry={entry}
                />
              ))}
              {pastEntries.length > 0 ? (
                <PastWorkToggle>
                  {pastEntries.map((entry) => (
                    <EntryArticle
                      key={`${entry.title}${entry.meta ?? ""}`}
                      entry={entry}
                    />
                  ))}
                </PastWorkToggle>
              ) : null}
            </div>
          </section>
        );
      })}

      <section className="mt-[56px]">
        <h2 className="text-[14px] font-normal leading-[1.55] text-[#8a8a8a]">
          {interests.title}
        </h2>
        <div className="mt-4 flex flex-col gap-[26px]">
          {interests.entries.map((entry) => (
            <p
              key={entry.title}
              className="text-[14px] font-medium leading-[1.55] text-white"
            >
              {entry.title}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-[56px]">
        <h2 className="text-[14px] font-normal leading-[1.55] text-[#8a8a8a]">
          {funFacts.title}
        </h2>
        <div className="mt-4 flex flex-col gap-[26px]">
          {funFacts.entries.map((entry) => (
            <p
              key={entry.title}
              className="text-[14px] font-medium leading-[1.55] text-white"
            >
              {entry.title}
            </p>
          ))}
        </div>
      </section>

      <div className="mt-[56px]">
        <BackToTop />
      </div>
    </main>
  );
}
