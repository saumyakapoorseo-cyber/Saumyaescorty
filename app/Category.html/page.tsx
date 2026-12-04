import { categories } from "@/lib/data";
import CategoryCard from "@/components/CategoryCard";

export const metadata = { title: "Browse categories" };

export default function Page() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <div className="eyebrow">DIRECTORY INDEX</div>
          <h1 className="page-title">Browse categories</h1>
          <p className="muted">Explore the directory by topic and listing type.</p>
        </div>
      </section>
      <section className="page-content wrap">
        <div className="category-grid">
          {categories.map((category, index) => (
            <CategoryCard
              key={category.slug}
              category={category}
              index={index}
            />
          ))}
        </div>
      </section>
    </>
  );
}
