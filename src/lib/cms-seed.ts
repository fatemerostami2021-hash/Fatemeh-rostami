import "server-only";
import { articleCover } from "@/lib/article-cover";
import { posts } from "@/lib/posts";
import { sites } from "@/lib/sites";
import { caseStudies } from "@/lib/case-studies";
import { seoCases } from "@/lib/seo-cases";
import { emptyCmsData, type CmsEntry } from "@/lib/cms-types";

type Seed = Omit<CmsEntry, "id" | "updatedAt">;
export function seedEntries(): Seed[] {
  const articles: Seed[] = posts.map(p => ({
    type: "article", slug: p.slug, category: p.cat, published: true,
    data: { ...emptyCmsData(), image: articleCover(p.slug),
      fa: { title: p.fa.title, summary: p.fa.body.join(" "), sections: p.fa.sections.map(([heading, body]) => ({ heading, body })) },
      en: { title: p.en.title, summary: p.en.body.join(" "), sections: p.en.sections.map(([heading, body]) => ({ heading, body })) }
    }
  }));
  const websites: Seed[] = sites.map(s => ({
    type: "project", slug: s.id, category: "website", published: true,
    data: { ...emptyCmsData(), image: "/work/" + s.id + ".webp", url: s.url ?? "",
      fa: { title: s.fa.name, summary: s.fa.desc, sections: s.fa.feats.map(heading => ({ heading, body: "" })) },
      en: { title: s.en.name, summary: s.en.desc, sections: s.en.feats.map(heading => ({ heading, body: "" })) }
    }
  }));
  const cases: Seed[] = caseStudies.map(c => ({
    type: "project", slug: c.id, category: c.category, published: true,
    data: { ...emptyCmsData(), code: c.code, image: "/work/cases/" + c.image + ".webp",
      fa: { title: c.fa.name, summary: c.fa.desc, sections: [] },
      en: { title: c.en.name, summary: c.en.desc, sections: [] },
      stages: c.fa.steps.map((step, i) => ({ fa: step, en: c.en.steps[i] ?? "", faText: "", enText: "", image: "" }))
    }
  }));
  for (const [slug, c] of [["portfolio-seo", seoCases["portfolio-site"]], ["kabab-seo", seoCases["kabab-dagh"]], ["apple-seo", seoCases["apple-store"]], ["luxora-seo", seoCases["luxora-store"]]] as const) {
    const current = cases.find(x => x.slug === slug);
    const data = { ...emptyCmsData(), image: "/work/cases/" + Object.keys(c.evidence)[0] + ".webp", url: c.url,
      fa: { title: c.name.fa, summary: c.intro.fa, sections: [] },
      en: { title: c.name.en, summary: c.intro.en, sections: [] },
      stages: c.stages.map(s => ({ fa: s.title.fa, en: s.title.en, faText: s.text.fa, enText: s.text.en,
        image: s.images[0] ? "/work/cases/" + s.images[0] + ".webp" : "", images: s.images.slice(1).map(i => "/work/cases/" + i + ".webp") }))
    };
    if (current) current.data = data;
  }
  return [...websites, ...cases, ...articles];
}

