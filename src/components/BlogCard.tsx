import {
  Bookmark,
  Calendar,
  Eye,
  MoreHorizontal,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { useSavedPostsStore } from "@/stores/useSavedPostsStore";
import type { Post } from "@/api/types/post";
import { toast } from "sonner";

interface BlogCardProps {
  post: Post;
}
export const BlogCard = ({ post }: BlogCardProps) => {
  const { savePost, removePost, isSaved } = useSavedPostsStore();
  const saved = isSaved(post.id);

  const handleSave = () => {
    if (saved) {
      removePost(post.id);
    } else {
      savePost(post);
    }
  };

  const randomImage = `https://picsum.photos/seed/${post.id}/800/500`;
  const authorAvatar = `https://i.pravatar.cc/150?u=${post.userId}`;
  return (
    <div className="group flex flex-col space-y-4 p-4 rounded-2xl hover:bg-gray-50 transition-colors duration-200">
      {/* Card Image */}
      <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-gray-200">
        <img
          src={randomImage}
          alt={post.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Author Info (Placeholder based on UserID) */}
      <div className="flex items-center gap-2">
        <Avatar className="h-6 w-6">
          <AvatarImage src={authorAvatar} />
          <AvatarFallback>U{post.userId}</AvatarFallback>
        </Avatar>
        <span className="text-xs font-bold text-gray-700">
          User #{post.userId}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h3
          onClick={() => toast.info("Fitur belum tersedia")}
          className="text-lg font-bold text-gray-900 leading-tight group-hover:text-[#567099] transition-colors cursor-pointer line-clamp-2"
        >
          {post.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {post.body}
        </p>
      </div>

      {/* Footer / Metadata */}
      <div className="pt-2 flex items-center justify-between text-xs text-gray-400 mt-auto">
        <div className="flex items-center gap-4">
          {/* Date */}
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" />
            <span>
              {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}, {new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" })}
            </span>
          </div>

          {/* Likes */}
          <div className="flex items-center gap-1.5" title="Likes">
            <ThumbsUp className="h-3.5 w-3.5" />
            <span className="font-medium">{post.reactions.likes}</span>
          </div>

          {/* Dislikes */}
          <div className="flex items-center gap-1.5 text-gray-300" title="Dislikes">
            <ThumbsDown className="h-3.5 w-3.5" />
            <span className="font-medium">{post.reactions.dislikes}</span>
          </div>

          {/* Views */}
          <div className="flex items-center gap-1.5" title="Views">
            <Eye className="h-3.5 w-3.5" />
            <span className="font-medium">{post.views.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
        <button
          onClick={handleSave}
          className={saved ? "text-yellow-500" : "text-gray-400 hover:text-gray-900 transition-colors"}
        >
          <Bookmark className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
        <button className="text-gray-400 hover:text-gray-900 transition-colors">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
