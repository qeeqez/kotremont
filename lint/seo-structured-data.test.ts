import {mkdtempSync, mkdirSync, rmSync, writeFileSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {describe, expect, it} from "vite-plus/test";
import {structuredData, validateIndexNowKey, validateSitemapDateSources} from "./seo-structured-data.js";

function withTempDir(fn: (dir: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "kotremont-seo-rules-"));
  try {
    fn(dir);
  } finally {
    rmSync(dir, {recursive: true, force: true});
  }
}

describe("seo/indexnow-key helper", () => {
  it("passes when public/ has exactly one matching 32-hex key file", () => {
    withTempDir((dir) => {
      mkdirSync(join(dir, "public"), {recursive: true});
      const key = "0123456789abcdef0123456789abcdef";
      writeFileSync(join(dir, "public", `${key}.txt`), `${key}\n`);
      expect(validateIndexNowKey(dir)).toEqual([]);
    });
  });

  it("reports missing, duplicate, and mismatched key files", () => {
    withTempDir((dir) => {
      mkdirSync(join(dir, "public"), {recursive: true});
      expect(validateIndexNowKey(dir)).toEqual([{messageId: "wrongKeyCount", data: {count: 0}}]);

      const key1 = "0123456789abcdef0123456789abcdef";
      writeFileSync(join(dir, "public", `${key1}.txt`), "wrong-content");
      expect(validateIndexNowKey(dir)).toEqual([{messageId: "keyContentMismatch", data: {filename: `${key1}.txt`}}]);

      const key2 = "fedcba9876543210fedcba9876543210";
      writeFileSync(join(dir, "public", `${key2}.txt`), key2);
      expect(validateIndexNowKey(dir)).toEqual([{messageId: "wrongKeyCount", data: {count: 2}}]);
    });
  });
});

describe("seo/sitemap-date-sources helper", () => {
  it("passes when all referenced source files exist", () => {
    withTempDir((dir) => {
      mkdirSync(join(dir, "scripts"), {recursive: true});
      mkdirSync(join(dir, "src/routes"), {recursive: true});
      writeFileSync(join(dir, "src/routes/index.tsx"), "export {};");
      writeFileSync(join(dir, "scripts/generate-sitemap-dates.mjs"), `const files = ["src/routes/index.tsx"];`);
      expect(validateSitemapDateSources(dir)).toEqual([]);
    });
  });

  it("reports missing tracked files", () => {
    withTempDir((dir) => {
      mkdirSync(join(dir, "scripts"), {recursive: true});
      writeFileSync(join(dir, "scripts/generate-sitemap-dates.mjs"), `const files = ["src/routes/missing.tsx"];`);
      expect(validateSitemapDateSources(dir)).toEqual([{messageId: "missingSourceFile", data: {file: "src/routes/missing.tsx"}}]);
    });
  });
});

describe("seo/structured-data AST rule", () => {
  function runVisitor(filename: string) {
    const reports: Array<{messageId: string; data?: Record<string, string>}> = [];
    const context = {
      filename,
      report(descriptor: {messageId: string; data?: Record<string, string>}) {
        reports.push({messageId: descriptor.messageId, ...(descriptor.data ? {data: descriptor.data} : {})});
      },
    };
    const visitor = structuredData.create(context as unknown as Parameters<typeof structuredData.create>[0]);
    return {visitor, reports};
  }

  it("flags forbidden Article schema on non-blog routes", () => {
    const {visitor, reports} = runVisitor("/repo/src/routes/services.tsx");
    visitor.ObjectExpression?.({
      type: "ObjectExpression",
      properties: [
        {
          type: "Property",
          computed: false,
          key: {type: "Literal", value: "@type"},
          value: {type: "Literal", value: "Article"},
        },
      ],
    } as never);
    expect(reports).toEqual([{messageId: "forbiddenArticleType", data: {type: "Article"}}]);
  });

  it("allows Article schema inside src/routes/blog/ if added later", () => {
    const {visitor, reports} = runVisitor("/repo/src/routes/blog/post.tsx");
    visitor.ObjectExpression?.({
      type: "ObjectExpression",
      properties: [
        {
          type: "Property",
          computed: false,
          key: {type: "Literal", value: "@type"},
          value: {type: "Literal", value: "Article"},
        },
      ],
    } as never);
    expect(reports).toEqual([]);
  });

  it("requires #business type/url/contactPoint.areaServed and createWebPageNode fields", () => {
    const {visitor, reports} = runVisitor("/repo/src/lib/seo-structured.ts");
    visitor.ObjectExpression?.({
      type: "ObjectExpression",
      properties: [
        {type: "Property", computed: false, key: {type: "Literal", value: "@id"}, value: {type: "Identifier", name: "businessId"}},
        {
          type: "Property",
          computed: false,
          key: {type: "Literal", value: "@type"},
          value: {type: "Literal", value: "HomeAndConstructionBusiness"},
        },
        {type: "Property", computed: false, key: {type: "Identifier", name: "url"}, value: {type: "Identifier", name: "siteUrl"}},
        {
          type: "Property",
          computed: false,
          key: {type: "Identifier", name: "contactPoint"},
          value: {type: "ObjectExpression", properties: []},
        },
      ],
    } as never);
    visitor.FunctionDeclaration?.({
      type: "FunctionDeclaration",
      id: {type: "Identifier", name: "createWebPageNode"},
      body: {body: [{type: "ReturnStatement", argument: {type: "ObjectExpression", properties: []}}]},
    } as never);
    visitor["Program:exit"]?.({type: "Program"} as never);
    expect(reports).toEqual([
      {messageId: "missingBusinessType", data: {missing: "Organization"}},
      {messageId: "businessUrlSlash"},
      {messageId: "missingContactAreaServed"},
      {messageId: "missingDateModified"},
      {messageId: "missingPublisher"},
    ]);
  });

  it("requires getHomePageStructuredData() in src/routes/index.tsx", () => {
    const {visitor, reports} = runVisitor("/repo/src/routes/index.tsx");
    visitor["Program:exit"]?.({type: "Program"} as never);
    expect(reports).toEqual([{messageId: "missingHomeWebPage"}]);
  });

  it("forbids invalid inLanguage on schema.org/Service nodes", () => {
    const {visitor, reports} = runVisitor("/repo/src/lib/seo-structured.ts");
    visitor.ObjectExpression?.({
      type: "ObjectExpression",
      properties: [
        {type: "Property", computed: false, key: {type: "Literal", value: "@type"}, value: {type: "Literal", value: "Service"}},
        {type: "Property", computed: false, key: {type: "Identifier", name: "inLanguage"}, value: {type: "Identifier", name: "inLanguage"}},
      ],
    } as never);
    expect(reports).toEqual([{messageId: "forbiddenServiceInLanguage"}]);
  });
});
