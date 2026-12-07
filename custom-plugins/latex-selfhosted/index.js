// 2026-12-08 KaTeX 自托管：包装 @quartz-community/latex，把 externalResources()
// 里硬编码的 jsdelivr 外链改写为本地 /static/katex/（去掉线上对 cdn.jsdelivr.net 的依赖）。
// 配套资产在 quartz/static/katex/（katex.min.css、contrib/copy-tex.min.js、fonts/），
// 由内置 Static emitter 原样发布到 public/static/katex/；
// katex.min.css 内的字体 url(fonts/...) 是相对路径，随 CSS 落在 /static/katex/fonts/ 下。
// 数学公式的 HTML 由 rehype-katex 在构建期生成，不需要 katex.min.js。
import * as QuartzCommunityLatex from "@quartz-community/latex";

const BaseLatex =
  QuartzCommunityLatex.Latex ?? QuartzCommunityLatex.default?.Latex ?? QuartzCommunityLatex.default;

if (typeof BaseLatex !== "function") {
  throw new Error("latex-selfhosted: cannot resolve Latex factory from @quartz-community/latex");
}

// @quartz-community/latex 的 dist 把 CDN 前缀（含版本号）写死，统一改写到本地目录
const KATEX_CDN_PREFIX = /^https?:\/\/cdn\.jsdelivr\.net\/npm\/katex@[^/]+\/dist\//;
const LOCAL_PREFIX = "/static/katex/";

function localize(url) {
  return typeof url === "string" ? url.replace(KATEX_CDN_PREFIX, LOCAL_PREFIX) : url;
}

const LatexSelfHosted = (opts) => {
  const base = BaseLatex(opts);
  return {
    ...base,
    externalResources(ctx) {
      const res = base.externalResources ? base.externalResources(ctx) : undefined;
      if (!res) return res;
      return {
        ...res,
        css: (res.css ?? []).map((r) => ({ ...r, content: localize(r.content) })),
        js: (res.js ?? []).map((r) => (r.src ? { ...r, src: localize(r.src) } : r)),
      };
    },
  };
};

export default LatexSelfHosted;
