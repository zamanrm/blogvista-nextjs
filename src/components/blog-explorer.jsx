import Image from "next/image";
import { blogPosts } from "@/lib/blogs";

const categoryColors = {
  blue: "bg-[#3674dc]",
  green: "bg-[#56a574]",
  orange: "bg-[#e69b4c]",
  violet: "bg-[#8c69cf]",
};

function BlogCard({ post }) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-xl border border-[#ebeae6] bg-white shadow-[0_6px_20px_rgba(37,47,60,0.035)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(37,47,60,0.1)]">
      <div className="relative aspect-[1.67] overflow-hidden bg-[#e9edf4] max-[520px]:aspect-[1.85]">
        <Image
          alt={post.imageAlt}
          className="object-cover transition duration-500 group-hover:scale-105"
          fill
          sizes="(max-width: 520px) 100vw, (max-width: 1050px) 50vw, 25vw"
          src={post.image}
        />
        <span className={`absolute bottom-[11px] left-3 rounded-full border border-white/70 px-2.5 py-1.5 text-[9px] font-bold text-white ${categoryColors[post.color]}`}>
          {post.category}
        </span>
      </div>
      <div className="p-[15px] sm:px-[17px]">
        <div className="flex items-center gap-[7px] text-[9px] text-[#89919b]">
          <span>{post.date}</span>
          <span className="text-sm text-[#c1c6cd]" aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="mb-2 mt-[11px] text-[15px] leading-[1.35] font-bold tracking-[-.35px] text-[#1c2633] max-[520px]:text-base">
          {post.title}
        </h3>
        <p className="m-0 min-h-[54px] overflow-hidden text-[11px] leading-[1.65] text-[#76808c] sm:min-h-[38px] max-[520px]:min-h-0">
          {post.description}
        </p>
      </div>
    </article>
  );
}

export function BlogExplorer({ searchQuery }) {
  const normalizedQuery = searchQuery.toLocaleLowerCase();
  const filteredPosts = blogPosts.filter((post) =>
    [post.title, post.description, post.category].some((value) =>
      value.toLocaleLowerCase().includes(normalizedQuery),
    ),
  );

  return (
    <div id="categories">
      {searchQuery && (
        <div className="mb-[17px] mt-[-4px] text-xs text-[#78818d]" aria-live="polite">
          Showing results for <strong className="text-[#334258]">&ldquo;{searchQuery}&rdquo;</strong>
        </div>
      )}
      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-[19px] xl:grid-cols-4">
          {filteredPosts.map((post) => <BlogCard key={post.id} post={post} />)}
        </div>
      ) : (
        <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[14px] border border-dashed border-[#d4dce9] bg-[#f2f4f8] text-center">
          <span className="text-[28px] text-[#2865dc]" aria-hidden="true">✳</span>
          <h3 className="mb-1.5 mt-2 text-[17px] font-bold text-[#1c2633]">No stories found just yet.</h3>
          <p className="m-0 text-xs text-[#6f7885]">Try a different search, or browse all of our latest reads.</p>
        </div>
      )}
    </div>
  );
}
