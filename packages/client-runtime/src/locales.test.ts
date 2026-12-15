import { describe, expect, it } from "vite-plus/test";

import { resolveLocaleSelection } from "./locales.ts";

const SUPPORTED = ["en", "pt-BR", "zh"];

describe("resolveLocaleSelection", () => {
  it.each([
    [["pt-BR-u-nu-latn", "en-GB"], "pt-BR", "pt-BR-u-nu-latn"],
    [["zh-TW-u-nu-latn", "en-US"], "en", "en-US"],
  ] as const)("system languages %j", (systemLocales, catalogLocale, formattingLocale) => {
    expect(resolveLocaleSelection("system", systemLocales, SUPPORTED, "en")).toEqual({
      catalogLocale,
      formattingLocale,
    });
  });

  // 目錄有 zh-TW 時：各種繁體標籤都要對到 zh-TW，簡體標籤仍對到 zh
  it.each([
    [["zh-TW", "en-US"], "zh-TW", "zh-TW"],
    [["zh-Hant-TW", "en-US"], "zh-TW", "zh-Hant-TW"],
    [["zh-HK", "en-US"], "zh-TW", "zh-HK"],
    [["zh-CN", "en-US"], "zh", "zh-CN"],
    [["zh-Hans-CN", "en-US"], "zh", "zh-Hans-CN"],
  ] as const)(
    "with zh-TW supported, system languages %j",
    (systemLocales, catalogLocale, formattingLocale) => {
      expect(
        resolveLocaleSelection("system", systemLocales, [...SUPPORTED, "zh-TW"], "en"),
      ).toEqual({ catalogLocale, formattingLocale });
    },
  );

  it("an explicit zh-TW setting is kept", () => {
    expect(
      resolveLocaleSelection("zh-TW", ["en-US"], [...SUPPORTED, "zh-TW"], "en").catalogLocale,
    ).toBe("zh-TW");
  });
});
