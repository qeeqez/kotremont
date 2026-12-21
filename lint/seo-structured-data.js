import {existsSync, readdirSync, readFileSync} from "node:fs";
import {dirname, join, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import {defineRule} from "vite-plus/lint/plugins";

const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const INDEXNOW_KEY_PATTERN = /^([0-9a-f]{32})\.txt$/;
const FORBIDDEN_ARTICLE_TYPES = new Set(["Article", "BlogPosting", "NewsArticle"]);
const REQUIRED_BUSINESS_TYPES = ["HomeAndConstructionBusiness", "Organization"];

function getPropKey(prop) {
  if (!prop || prop.type !== "Property") return undefined;
  if (prop.key.type === "Identifier" && !prop.computed) return prop.key.name;
  if (prop.key.type === "Literal") return String(prop.key.value);
  return undefined;
}

function findProp(objNode, keyName) {
  return objNode.properties.find((prop) => getPropKey(prop) === keyName);
}

function getStringValues(node) {
  if (!node) return [];
  if (node.type === "Literal" && typeof node.value === "string") return [node.value];
  if (node.type === "ArrayExpression") {
    return node.elements.filter((el) => el?.type === "Literal" && typeof el.value === "string").map((el) => el.value);
  }
  return [];
}

function isRootSiteUrlTemplate(node) {
  if (!node || node.type !== "TemplateLiteral") return false;
  return (
    node.expressions.length === 1 &&
    node.expressions[0].type === "Identifier" &&
    node.expressions[0].name === "siteUrl" &&
    node.quasis.length === 2 &&
    node.quasis[0].value.raw === "" &&
    node.quasis[1].value.raw === "/"
  );
}

function isBusinessEntityNode(objNode) {
  const idProp = findProp(objNode, "@id");
  return idProp?.value?.type === "Identifier" && idProp.value.name === "businessId" && Boolean(findProp(objNode, "@type"));
}

function hasContactAreaServed(contactProp) {
  const value = contactProp?.value;
  return value?.type === "ObjectExpression" && Boolean(findProp(value, "areaServed"));
}

function checkBusinessEntity(node, report) {
  const typeValues = getStringValues(findProp(node, "@type")?.value);
  const missing = REQUIRED_BUSINESS_TYPES.filter((type) => !typeValues.includes(type));
  if (missing.length > 0) report({node, messageId: "missingBusinessType", data: {missing: missing.join(", ")}});
  const urlProp = findProp(node, "url");
  if (!isRootSiteUrlTemplate(urlProp?.value)) report({node: urlProp ?? node, messageId: "businessUrlSlash"});
  const contactProp = findProp(node, "contactPoint");
  if (!hasContactAreaServed(contactProp)) report({node: contactProp ?? node, messageId: "missingContactAreaServed"});
}

function hasSpreadIdentifier(objNode, name) {
  return objNode.properties.some((prop) => {
    if (prop.type !== "SpreadElement") return false;
    const arg = prop.argument;
    return arg.type === "ConditionalExpression" && arg.consequent.type === "ObjectExpression" && Boolean(findProp(arg.consequent, name));
  });
}

function checkWebPageObject(objNode, report) {
  const hasDate = Boolean(findProp(objNode, "dateModified")) || hasSpreadIdentifier(objNode, "dateModified");
  if (!hasDate) report({node: objNode, messageId: "missingDateModified"});
  if (!findProp(objNode, "publisher")) report({node: objNode, messageId: "missingPublisher"});
}

function createStructuredFileVisitor(normalized, context) {
  const isStructuredFile = normalized.endsWith("/src/lib/seo-structured.ts");
  const isHomeRoute = normalized.endsWith("/src/routes/index.tsx");
  const isBlogRoute = normalized.includes("/src/routes/blog/");
  const isSrcFile = normalized.includes("/src/") && !isBlogRoute;
  let sawBusiness = false;
  let sawWebPageFn = false;
  let sawHomePageCall = false;
  const report = (descriptor) => context.report(descriptor);

  return {
    ObjectExpression(node) {
      if (isSrcFile) {
        const types = getStringValues(findProp(node, "@type")?.value);
        const forbidden = types.find((type) => FORBIDDEN_ARTICLE_TYPES.has(type));
        if (forbidden) report({node, messageId: "forbiddenArticleType", data: {type: forbidden}});
        if (types.includes("Service") && findProp(node, "inLanguage")) {
          report({node: findProp(node, "inLanguage"), messageId: "forbiddenServiceInLanguage"});
        }
      }
      if (isStructuredFile && isBusinessEntityNode(node)) {
        sawBusiness = true;
        checkBusinessEntity(node, report);
      }
    },
    FunctionDeclaration(node) {
      if (isStructuredFile && node.id?.name === "createWebPageNode") {
        sawWebPageFn = true;
        const ret = node.body.body.find((stmt) => stmt.type === "ReturnStatement");
        if (ret?.argument?.type === "ObjectExpression") checkWebPageObject(ret.argument, report);
        else report({node, messageId: "missingWebPageReturn"});
      }
    },
    CallExpression(node) {
      if (isHomeRoute && node.callee.type === "Identifier" && node.callee.name === "getHomePageStructuredData") {
        sawHomePageCall = true;
      }
    },
    "Program:exit"(node) {
      if (isStructuredFile && !sawBusiness) report({node, messageId: "missingBusinessNode"});
      if (isStructuredFile && !sawWebPageFn) report({node, messageId: "missingWebPageFn"});
      if (isHomeRoute && !sawHomePageCall) report({node, messageId: "missingHomeWebPage"});
    },
  };
}

export const structuredData = defineRule({
  meta: {
    type: "problem",
    docs: {
      description:
        "Guard JSON-LD entity type, canonical root URL, contactPoint.areaServed, WebPage dateModified/publisher, and forbid fake Article schema.",
    },
    messages: {
      missingBusinessNode: "src/lib/seo-structured.ts must define the canonical #business entity node.",
      missingBusinessType: "The #business JSON-LD @type array is missing: {{missing}}.",
      businessUrlSlash: "The #business JSON-LD url must use `${siteUrl}/` to match canonical root.",
      missingContactAreaServed: "The #business contactPoint must specify areaServed.",
      missingWebPageFn: "src/lib/seo-structured.ts must define createWebPageNode.",
      missingWebPageReturn: "createWebPageNode must return an object literal.",
      missingDateModified: "createWebPageNode must emit dateModified from real git sitemap dates.",
      missingPublisher: "createWebPageNode must link publisher to businessId.",
      missingHomeWebPage: "src/routes/index.tsx must emit getHomePageStructuredData() in head().",
      forbiddenArticleType: 'Do not emit fabricated "{{type}}" schema on non-blog commercial pages.',
      forbiddenServiceInLanguage: "inLanguage is not a valid property on schema.org/Service; keep it on WebPage/FAQPage instead.",
    },
  },
  create(context) {
    const normalized = context.filename.replaceAll("\\", "/");
    if (!normalized.includes("/src/")) return {};
    return createStructuredFileVisitor(normalized, context);
  },
});

export function validateIndexNowKey(rootDir = defaultRoot) {
  const publicDir = join(rootDir, "public");
  if (!existsSync(publicDir)) return [{messageId: "missingPublicDir"}];
  const matches = readdirSync(publicDir).filter((name) => INDEXNOW_KEY_PATTERN.test(name));
  if (matches.length !== 1) {
    return [{messageId: "wrongKeyCount", data: {count: matches.length}}];
  }
  const filename = matches[0];
  const expectedKey = filename.match(INDEXNOW_KEY_PATTERN)[1];
  const content = readFileSync(join(publicDir, filename), "utf8").trim();
  if (content !== expectedKey) {
    return [{messageId: "keyContentMismatch", data: {filename}}];
  }
  return [];
}

export const indexnowKey = defineRule({
  meta: {
    type: "problem",
    docs: {description: "Ensure public/ contains exactly one valid 32-hex IndexNow verification key file matching its filename."},
    messages: {
      missingPublicDir: "public/ directory not found when validating IndexNow key file.",
      wrongKeyCount: "Expected exactly 1 IndexNow key file (<32-hex>.txt) in public/, found {{count}}.",
      keyContentMismatch: "IndexNow key file public/{{filename}} content does not match its filename.",
    },
  },
  create(context) {
    const normalized = context.filename.replaceAll("\\", "/");
    if (!normalized.endsWith("/src/lib/seo.ts") && !normalized.endsWith("/scripts/submit-indexnow.mjs")) return {};
    return {
      Program(node) {
        for (const issue of validateIndexNowKey()) {
          context.report({node, ...issue});
        }
      },
    };
  },
});

export function validateSitemapDateSources(rootDir = defaultRoot) {
  const scriptPath = join(rootDir, "scripts/generate-sitemap-dates.mjs");
  if (!existsSync(scriptPath)) return [{messageId: "missingScript"}];
  const source = readFileSync(scriptPath, "utf8");
  const paths = [...new Set([...source.matchAll(/"((?:src|messages|public)\/[^"]+\.[a-z]+)"/g)].map(([, file]) => file))];
  const issues = [];
  for (const file of paths) {
    if (!existsSync(join(rootDir, file))) {
      issues.push({messageId: "missingSourceFile", data: {file}});
    }
  }
  return issues;
}

export const sitemapDateSources = defineRule({
  meta: {
    type: "problem",
    docs: {description: "Ensure every source path tracked in scripts/generate-sitemap-dates.mjs exists on disk."},
    messages: {
      missingScript: "scripts/generate-sitemap-dates.mjs not found.",
      missingSourceFile: "Tracked sitemap date source file does not exist: {{file}}.",
    },
  },
  create(context) {
    const normalized = context.filename.replaceAll("\\", "/");
    if (!normalized.endsWith("/scripts/generate-sitemap-dates.mjs")) return {};
    return {
      Program(node) {
        for (const issue of validateSitemapDateSources()) {
          context.report({node, ...issue});
        }
      },
    };
  },
});
