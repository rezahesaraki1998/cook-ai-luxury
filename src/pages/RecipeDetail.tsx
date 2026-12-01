import { Link, useNavigate, useParams } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEO, { SITE_URL } from "@/components/SEO";
import { FoodDetail, recipeSchema, usePremium } from "@/components/PopularFoods";
import { popularFoods } from "@/data/popularFoods";
import { useLanguage } from "@/i18n/LanguageContext";
import NotFound from "./NotFound";

const RecipeDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locale } = useLanguage();
  const isFa = locale === "fa";
  const { loggedIn, premium } = usePremium();
  const food = popularFoods.find((f) => f.id === id);
  if (!food) return <NotFound />;

  const related = popularFoods.filter((f) => f.category === food.category && f.id !== food.id).slice(0, 4);
  const unlock = () => {
    if (!loggedIn) return navigate("/auth");
    navigate("/");
    setTimeout(() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" }), 400);
  };
  const title = isFa
    ? `طرز تهیه ${food.name} | مواد لازم، کالری و نکات | کوک لاکچری`
    : `${food.nameEn} Recipe | Ingredients & Calories | Cook Luxury`;
  const description = isFa
    ? `طرز تهیه ${food.name}: ${food.summary} مواد لازم: ${food.ingredients}. زمان پخت ${food.time}.`
    : `${food.nameEn} recipe: ingredients, cooking time and nutrition facts on Cook Luxury.`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { ...recipeSchema(food), "@id": `${SITE_URL}/recipes/${food.id}#recipe` },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Cook Luxury", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "محبوب‌ترین دستورها", item: `${SITE_URL}/popular-recipes` },
          { "@type": "ListItem", position: 3, name: food.name, item: `${SITE_URL}/recipes/${food.id}` },
        ],
      },
    ],
  };

  return (
    <>
      <SEO title={title} description={description} path={`/recipes/${food.id}`} type="article"
        image={new URL(food.image, SITE_URL).href}
        keywords={`${food.name}, طرز تهیه ${food.name}, کالری ${food.name}, ${food.nameEn}, دستور پخت`}
        jsonLd={jsonLd} />
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-24 md:pt-28 pb-12 container mx-auto px-4">
          <nav aria-label="breadcrumb" className="flex items-center gap-1 text-sm text-muted-foreground mb-4">
            <Link to="/" className="hover:text-foreground">{isFa ? "خانه" : "Home"}</Link>
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            <Link to="/popular-recipes" className="hover:text-foreground">{isFa ? "محبوب‌ترین دستورها" : "Popular recipes"}</Link>
            <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            <span className="text-foreground">{isFa ? food.name : food.nameEn}</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold mb-6">{isFa ? `طرز تهیه ${food.name}` : `${food.nameEn} recipe`}</h1>
          <FoodDetail food={food} isFa={isFa} premium={premium} onUnlock={unlock} />

          <section aria-label={isFa ? "دستورهای مشابه" : "Related recipes"}>
            <h2 className="text-xl font-bold mb-4">{isFa ? "دستورهای مشابه" : "Related recipes"}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {related.map((f) => (
                <Link key={f.id} to={`/recipes/${f.id}`} className="rounded-2xl overflow-hidden bg-card border border-black/25 hover:shadow-lg transition-shadow">
                  <img src={f.image} alt={f.name} loading="lazy" width={912} height={736} className="w-full aspect-[5/4] object-cover" />
                  <div className="p-3 font-bold text-sm">{isFa ? f.name : f.nameEn}</div>
                </Link>
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RecipeDetail;
