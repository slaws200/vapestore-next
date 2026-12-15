import { Category } from "@/types/category";
import Image from "next/image";
import { categoryNamesRu } from "@/utils/constants";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <div className={`h-full flex flex-col justify-between`}>
      <div className="relative aspect-square bg-surface-muted rounded-md">
        <Image
          src={
            category.image && category.image.startsWith("http")
              ? category.image
              : `/${category.image}`
          }
          alt={category.name}
          fill
          sizes="(max-width: 768px) 100vw"
          className="rounded-md"
        />
      </div>
      <div className="flex flex-col h-full justify-between">
        <h2 className="text-xs font-semibold text-foreground">
          {categoryNamesRu[category.name] || category.name}
        </h2>
      </div>
    </div>
  );
}
