import {palette} from "@/config/brand";
import type {CSSProperties} from "react";
import type {OgPageData} from "./pages";

const NO_TRACKING_LOCALES = new Set(["ar", "fa", "hy", "ka", "zh"]);

function getFontFamily(locale: string) {
  switch (locale) {
    case "ar":
    case "fa":
      return "Noto Sans Arabic, Manrope, Noto Sans, Golos Text";
    case "hy":
      return "Noto Sans Armenian, Golos Text, Manrope, Noto Sans";
    case "ka":
      return "Noto Sans Georgian, Golos Text, Manrope, Noto Sans";
    case "zh":
      return "Noto Sans SC, Golos Text, Manrope, Noto Sans";
    default:
      return "Golos Text, Manrope, Noto Sans, Noto Sans Arabic, Noto Sans Armenian, Noto Sans Georgian, Noto Sans SC";
  }
}

function getHomeHeadlineSize(prefix: string, accent: string) {
  const maxLength = Math.max(prefix.length, accent.length);
  if (maxLength <= 11) return 102;
  if (maxLength <= 14) return 88;
  if (maxLength <= 17) return 76;
  return 66;
}

function getInteriorTitleSize(title: string) {
  const length = title.length;
  if (length <= 24) return 60;
  if (length <= 42) return 50;
  return 44;
}

const brandStyle: CSSProperties = {
  fontSize: 30,
  fontWeight: 800,
  color: palette.ink,
};

const middleRowStyle: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 48,
  flexGrow: 1,
};

const copyColumnStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  maxWidth: 776,
  gap: 18,
};

const homeLinesStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
};

const eyebrowStyle: CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  color: palette.muted,
};

const descriptionStyle: CSSProperties = {
  fontSize: 25,
  fontWeight: 500,
  lineHeight: 1.45,
  color: palette.muted,
};

const logoCardStyle: CSSProperties = {
  width: 224,
  height: 176,
  borderRadius: 8,
  backgroundColor: palette.stone,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
};

const footerSectionStyle: CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: 18,
};

const locationRowStyle: CSSProperties = {
  display: "flex",
  flexDirection: "row",
  justifyContent: "flex-end",
};

const locationStyle: CSSProperties = {
  fontSize: 28,
  fontWeight: 800,
  color: palette.muted,
};

const dividerTrackStyle: CSSProperties = {
  width: "100%",
  height: 3,
  display: "flex",
  flexDirection: "row",
  alignItems: "center",
  position: "relative",
};

const hairlineStyle: CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  top: 1,
  height: 1,
  backgroundColor: palette.line,
};

const accentBarStyle: CSSProperties = {
  width: 82,
  height: 3,
  backgroundColor: palette.signal,
  position: "relative",
};

function renderPageCopy(page: OgPageData, noTracking: boolean) {
  if (page.kind === "home") {
    const fontSize = getHomeHeadlineSize(page.headlinePrefix, page.headlineAccent);
    const headlineStyle: CSSProperties = {
      fontSize,
      fontWeight: 700,
      lineHeight: 1.06,
      letterSpacing: noTracking ? "0" : "-0.04em",
      color: palette.ink,
    };
    return (
      <div style={homeLinesStyle}>
        <div style={headlineStyle}>{page.headlinePrefix}</div>
        <div style={headlineStyle}>{page.headlineAccent}</div>
      </div>
    );
  }

  const titleStyle: CSSProperties = {
    fontSize: getInteriorTitleSize(page.title),
    fontWeight: 700,
    lineHeight: 1.15,
    letterSpacing: noTracking ? "0" : "-0.025em",
    color: palette.ink,
  };
  return (
    <>
      {page.eyebrow ? <div style={eyebrowStyle}>{page.eyebrow}</div> : null}
      <div style={titleStyle}>{page.title}</div>
      <div style={descriptionStyle}>{page.description}</div>
    </>
  );
}

export function OgCard({page, locale, isRtl, logoSrc}: {page: OgPageData; locale: string; isRtl: boolean; logoSrc: string}) {
  const noTracking = NO_TRACKING_LOCALES.has(locale);
  const rootStyle: CSSProperties = {
    width: 1200,
    height: 630,
    padding: "64px 76px 56px 76px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    backgroundColor: palette.white,
    color: palette.ink,
    direction: isRtl ? "rtl" : "ltr",
    fontFamily: getFontFamily(locale),
  };

  return (
    <div style={rootStyle}>
      <div style={brandStyle}>{page.brandName}</div>
      <div style={middleRowStyle}>
        <div style={copyColumnStyle}>{renderPageCopy(page, noTracking)}</div>
        <div style={logoCardStyle}>
          <img src={logoSrc} width={176} height={132} alt="" />
        </div>
      </div>
      <div style={footerSectionStyle}>
        <div style={locationRowStyle}>
          <div style={locationStyle}>{page.locationLabel}</div>
        </div>
        <div style={dividerTrackStyle}>
          <div style={hairlineStyle} />
          <div style={accentBarStyle} />
        </div>
      </div>
    </div>
  );
}
