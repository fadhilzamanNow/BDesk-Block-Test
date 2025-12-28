import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import heroPost from "@/assets/heroPost.svg";
import { BlogCard } from "@/components/BlogCard";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  List,
  Plus,
  Search,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { usePosts, useTags } from "@/hooks/usePosts";
import { useState, useMemo, useEffect } from "react";
import { useSavedPostsStore } from "@/stores/useSavedPostsStore";
import { toast } from "sonner";

export const Route = createFileRoute("/_public/post")({
  component: RouteComponent,
});

const TABS = ["All Topics", "tech", "education"] as const;

const LIMIT = 6;

function RouteComponent() {
  const [page, setPage] = useState(1);
  const [activeTab, setActiveTab] = useState<string>("All Topics");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const savedPosts = useSavedPostsStore((s) => s.savedPosts);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const skip = (page - 1) * LIMIT;
  const tag = activeTab === "All Topics" ? undefined : activeTab;

  const { data, isLoading } = usePosts({
    limit: LIMIT,
    skip,
    tag,
    q: debouncedSearch || undefined,
  });
  const { data: allTags } = useTags();

  const recommendTags = useMemo(() => {
    if (!allTags || allTags.length <= 5) return allTags ?? [];
    const start = Math.floor(Math.random() * (allTags.length - 5));
    return allTags.slice(start, start + 5);
  }, [allTags]);

  const posts = data?.posts ?? [];
  const totalPages = Math.ceil((data?.total ?? 0) / LIMIT);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setPage(1);
    setSearch("");
  };

  const handleTagClick = (tag: string) => {
    setActiveTab(tag);
    setPage(1);
    setSearch("");
  };

  return (
    <div>
      <section className="bg-gray-50 border-b border-gray-100">
        <div className="container mx-auto px-6 py-12 flex flex-col gap-4 md:flex-row items-center justify-between">
          <div className="max-w-xl space-y-6">
            <h1 className="text-sm md:text-2xl font-bold text-gray-900 tracking-tight">
              Read Blogs
            </h1>
            <p className="text-gray-600  leading-relaxed">
              Displays information, visualizations, graphics and text with a
              display that is more interesting to explore.
            </p>
            <Button className="text-sm bg-black text-white hover:bg-gray-800 rounded-lg px-8 py-6  font-semibold">
              Write Blog
            </Button>
          </div>
          <div className="mt-8 md:mt-0">
            <img src={heroPost} className="scale-150" />
          </div>
        </div>
      </section>
      <div className="container mx-auto px-6 py-10">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 lg:col-span-9 space-y-8">
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search blogs"
                    className="pl-10 h-11 bg-white border-gray-200"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="icon"
                    className="h-11 w-11 bg-[#FFCE00] hover:bg-[#e6b800] text-black rounded-md"
                  >
                    <LayoutGrid className="h-5 w-5" />
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-11 w-11 border-gray-200 text-gray-500 rounded-md"
                  >
                    <List className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center gap-6 border-b border-gray-100 pb-1 overflow-x-auto">
                <button className="text-gray-400 hover:text-gray-600">
                  <Plus className="h-4 w-4" />
                </button>
                {TABS.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => handleTabChange(tab)}
                    className={
                      activeTab === tab
                        ? "text-gray-900 font-bold border-b-2 border-[#FFCE00] pb-3 whitespace-nowrap"
                        : "text-gray-500 hover:text-gray-900 font-medium pb-3 whitespace-nowrap"
                    }
                  >
                    {tab === "tech" ? "Technology" : tab === "education" ? "Education" : tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                posts.map((post) => <BlogCard key={post.id} post={post} />)
              )}
            </div>

            <div className="flex items-center justify-between pt-10 border-t border-gray-100">
              <span className="text-sm text-gray-500">
                Showing {posts.length} of {data?.total ?? 0} Posts
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400"
                  disabled={page === 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                {page > 2 && (
                  <>
                    <Button
                      variant="ghost"
                      className="h-8 w-8 text-gray-600 p-0"
                      onClick={() => setPage(1)}
                    >
                      1
                    </Button>
                    {page > 3 && <span className="text-gray-400">...</span>}
                  </>
                )}
                {Array.from({ length: 3 }, (_, i) => page - 1 + i)
                  .filter((p) => p >= 1 && p <= totalPages)
                  .map((p) => (
                    <Button
                      key={p}
                      className={p === page ? "h-8 w-8 bg-[#3B82F6] hover:bg-blue-600 text-white p-0" : "h-8 w-8 text-gray-600 p-0"}
                      variant={p === page ? "default" : "ghost"}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Button>
                  ))}
                {page < totalPages - 1 && (
                  <>
                    {page < totalPages - 2 && <span className="text-gray-400">...</span>}
                    <Button
                      variant="ghost"
                      className="h-8 w-8 text-gray-600 p-0"
                      onClick={() => setPage(totalPages)}
                    >
                      {totalPages}
                    </Button>
                  </>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-600"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-3 space-y-10">
            {/* Tags */}
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                Recommend Tags
              </h4>
              <div className="flex flex-wrap gap-2">
                {recommendTags.map((tag) => (
                  <Badge
                    key={tag.slug}
                    variant="secondary"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-normal px-3 py-1.5 rounded-full cursor-pointer"
                    onClick={() => handleTagClick(tag.slug)}
                  >
                    {tag.name}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                Recently saved
              </h4>
              <div className="space-y-6">
                {savedPosts.length === 0 ? (
                  <p className="text-sm text-gray-400">No saved posts yet</p>
                ) : (
                  savedPosts.slice(0, 5).map((post) => (
                    <div key={post.id} className="flex flex-col space-y-2 group">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarImage
                            src={`https://i.pravatar.cc/150?u=${post.userId}`}
                          />
                          <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                        <span className="text-sm text-gray-600">
                          User {post.userId}
                        </span>
                      </div>
                      <h5
                        onClick={() => toast.info("Fitur belum tersedia")}
                        className="text-sm font-bold text-gray-900 leading-snug group-hover:underline cursor-pointer"
                      >
                        {post.title}
                      </h5>
                      <div className="flex items-center gap-4 text-[10px] text-gray-400">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}, {new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                        </div>
                        <div className="flex items-center gap-1">
                          <ThumbsUp className="h-3 w-3" />
                          {post.reactions.likes}
                        </div>
                        <div className="flex items-center gap-1 text-gray-300">
                          <ThumbsDown className="h-3 w-3" />
                          {post.reactions.dislikes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye className="h-3 w-3" />
                          {post.views}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
              {savedPosts.length > 5 && (
                <Button
                  variant="outline"
                  className="w-full mt-6 border-gray-200 text-sm font-semibold h-10"
                  onClick={() => toast.info("Fitur belum tersedia")}
                >
                  See all <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
