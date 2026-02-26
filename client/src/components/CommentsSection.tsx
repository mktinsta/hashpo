import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Reply, Trash2 } from "lucide-react";

interface Comment {
  id: number;
  author: string;
  avatar: string;
  content: string;
  likes: number;
  timestamp: string;
  isCreator?: boolean;
  replies?: Comment[];
}

export default function CommentsSection({ videoId }: { videoId: number }) {
  const [comments, setComments] = useState<Comment[]>([
    {
      id: 1,
      author: "John Doe",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      content: "Amazing video! Really helpful explanation of Web3 concepts.",
      likes: 45,
      timestamp: "2 hours ago",
      isCreator: false,
    },
    {
      id: 2,
      author: "Alex Digital",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
      content: "Thanks for watching! More videos coming soon.",
      likes: 12,
      timestamp: "1 hour ago",
      isCreator: true,
    },
    {
      id: 3,
      author: "Jane Smith",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
      content: "Could you do a follow-up on smart contracts?",
      likes: 23,
      timestamp: "30 minutes ago",
      isCreator: false,
    },
  ]);

  const [newComment, setNewComment] = useState("");
  const [likedComments, setLikedComments] = useState<number[]>([]);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment: Comment = {
      id: comments.length + 1,
      author: "You",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=You",
      content: newComment,
      likes: 0,
      timestamp: "now",
      isCreator: false,
    };

    setComments([comment, ...comments]);
    setNewComment("");
  };

  const handleLike = (commentId: number) => {
    if (likedComments.includes(commentId)) {
      setLikedComments(likedComments.filter((id) => id !== commentId));
    } else {
      setLikedComments([...likedComments, commentId]);
    }
  };

  const handleDelete = (commentId: number) => {
    setComments(comments.filter((c) => c.id !== commentId));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-white">Comments</h2>

      {/* Comment Input */}
      <div className="flex gap-4">
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=You"
          alt="Your avatar"
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="w-full bg-slate-700 border border-slate-600 rounded px-4 py-2 text-white placeholder-slate-500 resize-none"
            rows={3}
          />
          <div className="flex justify-end gap-2 mt-2">
            <Button
              onClick={() => setNewComment("")}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
            >
              Cancel
            </Button>
            <Button
              onClick={handleAddComment}
              disabled={!newComment.trim()}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Comment
            </Button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex gap-4 pb-4 border-b border-slate-700">
            {/* Avatar */}
            <img
              src={comment.avatar}
              alt={comment.author}
              className="w-10 h-10 rounded-full flex-shrink-0"
            />

            {/* Comment Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-white font-semibold">{comment.author}</span>
                {comment.isCreator && (
                  <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    Creator
                  </span>
                )}
                <span className="text-slate-500 text-sm">{comment.timestamp}</span>
              </div>

              <p className="text-slate-300 mb-3">{comment.content}</p>

              {/* Actions */}
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLike(comment.id)}
                  className={`flex items-center gap-1 text-sm transition ${
                    likedComments.includes(comment.id)
                      ? "text-red-500"
                      : "text-slate-400 hover:text-red-500"
                  }`}
                >
                  <Heart
                    className="w-4 h-4"
                    fill={likedComments.includes(comment.id) ? "currentColor" : "none"}
                  />
                  {comment.likes + (likedComments.includes(comment.id) ? 1 : 0)}
                </button>

                <button className="flex items-center gap-1 text-sm text-slate-400 hover:text-white transition">
                  <Reply className="w-4 h-4" />
                  Reply
                </button>

                {comment.author === "You" && (
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="flex items-center gap-1 text-sm text-slate-400 hover:text-red-500 transition ml-auto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More */}
      {comments.length > 0 && (
        <div className="text-center">
          <Button variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700">
            Load More Comments
          </Button>
        </div>
      )}
    </div>
  );
}
