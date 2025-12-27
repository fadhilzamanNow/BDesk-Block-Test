import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import heroPost from "@/assets/heroPost.svg";
import { BlogCard } from "@/components/BlogCard";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  MessageCircle,
  Plus,
  Search,
  ThumbsUp,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
export const Route = createFileRoute("/_public/post")({
  component: RouteComponent,
});

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "His mother had always taught him",
    body: "His mother had always taught him not to ever think of himself as better than others. He'd tried to live by this motto. He never looked down on those who were less fortunate or who had less money than him.",
    tags: ["history", "american", "crime"],
    reactions: { likes: 192, dislikes: 25 },
    views: 305,
    userId: 121,
  },
  {
    id: 2,
    title: "He was an expert but not in a discipline",
    body: "He was an expert but not in a discipline that anyone could fully appreciate. He knew how to hold the cone just right so that the soft server ice-cream fell into it at the precise angle.",
    tags: ["french", "fiction", "english"],
    reactions: { likes: 859, dislikes: 32 },
    views: 4884,
    userId: 91,
  },
  {
    id: 3,
    title: "The mystery of the old lighthouse",
    body: "The lighthouse had stood on the cliff for over a century, guiding ships safely to the harbor. But lately, strange lights had been seen flickering in the tower, even though the keeper had left years ago.",
    tags: ["mystery", "thriller", "ocean"],
    reactions: { likes: 420, dislikes: 10 },
    views: 1250,
    userId: 45,
  },
  {
    id: 4,
    title: "Cooking the perfect steak",
    body: "Many people think cooking a steak is easy, but getting that perfect medium-rare sear requires patience, high heat, and a little bit of butter basting at the very end.",
    tags: ["food", "cooking", "lifestyle"],
    reactions: { likes: 1500, dislikes: 45 },
    views: 8900,
    userId: 12,
  },
  {
    id: 5,
    title: "Why React is taking over the world",
    body: "Component-based architecture has revolutionized web development. It allows developers to build reusable UI elements that manage their own state, making complex apps easier to maintain.",
    tags: ["tech", "coding", "react"],
    reactions: { likes: 2300, dislikes: 120 },
    views: 15000,
    userId: 88,
  },
  {
    id: 6,
    title: "The quiet morning walk",
    body: "There is something magical about walking through the city before it wakes up. The streets are empty, the air is crisp, and you can actually hear the birds singing.",
    tags: ["lifestyle", "morning", "health"],
    reactions: { likes: 340, dislikes: 5 },
    views: 600,
    userId: 33,
  },
];

const SAVED_POSTS = [
  {
    id: 101,
    title: "You are Using ChatGPT Wrong!",
    author: "Wade Warren",
    date: "Jun 15",
    likes: 346,
    comments: 23,
  },
  {
    id: 102,
    title: "BlackBerry failed because it was stubborn",
    author: "Kristin Watson",
    date: "Jun 15",
    likes: 346,
    comments: 23,
  },
];

const TAGS = [
  "Mental Health",
  "Software Development",
  "Start Up",
  "Education",
  "Politic",
];

function RouteComponent() {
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
                <button className="text-gray-500 hover:text-gray-900 font-medium pb-3 whitespace-nowrap">
                  All Topics
                </button>
                <button className="text-gray-900 font-bold border-b-2 border-[#FFCE00] pb-3 whitespace-nowrap">
                  Technology
                </button>
                <button className="text-gray-500 hover:text-gray-900 font-medium pb-3 whitespace-nowrap">
                  Education
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-10">
              {BLOG_POSTS.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>

            <div className="flex items-center justify-between pt-10 border-t border-gray-100">
              <span className="text-sm text-gray-500">
                Showing {BLOG_POSTS.length} of 50 Posts
              </span>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-400"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button className="h-8 w-8 bg-[#3B82F6] hover:bg-blue-600 text-white p-0">
                  1
                </Button>
                <Button variant="ghost" className="h-8 w-8 text-gray-600 p-0">
                  2
                </Button>
                <Button variant="ghost" className="h-8 w-8 text-gray-600 p-0">
                  3
                </Button>
                <span className="text-gray-400">...</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-gray-600"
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
                {TAGS.map((tag) => (
                  <Badge
                    key={tag}
                    variant="secondary"
                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-normal px-3 py-1.5 rounded-full cursor-pointer"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">
                Recently saved
              </h4>
              <div className="space-y-6">
                {SAVED_POSTS.map((post) => (
                  <div key={post.id} className="flex flex-col space-y-2 group">
                    <div className="flex items-center gap-2">
                      <Avatar className="h-5 w-5">
                        <AvatarImage
                          src={`https://i.pravatar.cc/150?u=${post.id}`}
                        />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-gray-600">
                        {post.author}
                      </span>
                    </div>
                    <h5 className="text-sm font-bold text-gray-900 leading-snug group-hover:underline cursor-pointer">
                      {post.title}
                    </h5>
                    <div className="flex items-center gap-4 text-[10px] text-gray-400">
                      <span>{post.date}</span>
                      <div className="flex items-center gap-1">
                        <ThumbsUp className="h-3 w-3" />
                        {post.likes}
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        {post.comments}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="outline"
                className="w-full mt-6 border-gray-200 text-sm font-semibold h-10"
              >
                See all <ArrowUpRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
