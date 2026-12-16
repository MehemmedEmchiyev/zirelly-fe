import BlogsPage from "@/components/blogs/BlogsPage";
import { getServerLang } from "@/utils/server-lang";

const META = {
  az: { title: "Qadın Baxım Bloqu: Məsləhətlər və Bələdçilər | Zirelly", description: "Saç tökülməsi, rozmarin yağı, keratin və evdə saç baxımı haqqında faydalı məqalələr. Saçınızı gücləndirmək üçün sadə və işlək məsləhətlər Zirelly bloqunda." },
  en: { title: "Blogs", description: "Read our latest articles" },
  ru: { title: "Блоги", description: "Читайте наши последние статьи" },
};

export async function generateMetadata() {
  const lang = await getServerLang();
  const meta = META[lang] || META.az;

  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: "/bloqlar" },
  };
}

export default function Blogs() {
  return <BlogsPage />;
}
