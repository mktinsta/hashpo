import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Plus, Edit2, Trash2, Eye, EyeOff } from "lucide-react";

interface Page {
  id: string;
  title: string;
  slug: string;
  content: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface AdminPagesManagerProps {
  onCreatePage?: (page: Omit<Page, "id" | "createdAt" | "updatedAt">) => void;
  onUpdatePage?: (id: string, page: Partial<Page>) => void;
  onDeletePage?: (id: string) => void;
}

export default function AdminPagesManager({
  onCreatePage,
  onUpdatePage,
  onDeletePage,
}: AdminPagesManagerProps) {
  const [pages, setPages] = useState<Page[]>([
    {
      id: "1",
      title: "About HASHPO",
      slug: "about",
      content: "Learn about our platform...",
      published: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: "2",
      title: "How It Works",
      slug: "how-it-works",
      content: "Step by step guide...",
      published: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ]);

  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    content: "",
  });

  const handleCreate = () => {
    if (!formData.title || !formData.slug) return;

    const newPage: Page = {
      id: Date.now().toString(),
      title: formData.title,
      slug: formData.slug,
      content: formData.content,
      published: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setPages([...pages, newPage]);
    onCreatePage?.(newPage);
    setFormData({ title: "", slug: "", content: "" });
    setIsCreating(false);
  };

  const handleTogglePublish = (id: string) => {
    const page = pages.find((p) => p.id === id);
    if (!page) return;

    const updated = { ...page, published: !page.published };
    setPages(pages.map((p) => (p.id === id ? updated : p)));
    onUpdatePage?.(id, { published: !page.published });
  };

  const handleDelete = (id: string) => {
    setPages(pages.filter((p) => p.id !== id));
    onDeletePage?.(id);
  };

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-slate-800 border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-white">Pages Management</h3>
          <Button
            onClick={() => setIsCreating(!isCreating)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Page
          </Button>
        </div>

        {/* Create Form */}
        {isCreating && (
          <Card className="p-4 bg-slate-700 border-slate-600 mb-6">
            <div className="space-y-4">
              <div>
                <label className="block text-gray-400 text-sm mb-2">Page Title</label>
                <Input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., About HASHPO"
                  className="bg-slate-600 border-slate-500 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">URL Slug</label>
                <Input
                  type="text"
                  value={formData.slug}
                  onChange={(e) =>
                    setFormData({ ...formData, slug: e.target.value.toLowerCase() })
                  }
                  placeholder="e.g., about-hashpo"
                  className="bg-slate-600 border-slate-500 text-white"
                />
              </div>

              <div>
                <label className="block text-gray-400 text-sm mb-2">Content</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Enter page content (supports HTML and Markdown)"
                  className="w-full h-32 bg-slate-600 border border-slate-500 text-white rounded p-3 focus:outline-none focus:border-green-500"
                />
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => {
                    setIsCreating(false);
                    setFormData({ title: "", slug: "", content: "" });
                  }}
                  variant="outline"
                  className="flex-1 border-slate-600 text-white hover:bg-slate-700"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreate}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  Create Page
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Pages List */}
        <div className="space-y-3">
          {pages.map((page) => (
            <Card key={page.id} className="p-4 bg-slate-700 border-slate-600">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-white">{page.title}</h4>
                    {page.published ? (
                      <span className="bg-green-600/20 text-green-400 text-xs px-2 py-1 rounded">
                        Published
                      </span>
                    ) : (
                      <span className="bg-gray-600/20 text-gray-400 text-xs px-2 py-1 rounded">
                        Draft
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-sm">
                    /pages/{page.slug}
                  </p>
                  <p className="text-gray-500 text-xs mt-2">
                    Updated {page.updatedAt.toLocaleDateString()}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleTogglePublish(page.id)}
                    className="p-2 hover:bg-slate-600 rounded transition"
                    title={page.published ? "Unpublish" : "Publish"}
                  >
                    {page.published ? (
                      <Eye className="w-4 h-4 text-green-400" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-gray-400" />
                    )}
                  </button>

                  <button
                    onClick={() => setEditingId(page.id)}
                    className="p-2 hover:bg-slate-600 rounded transition"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4 text-blue-400" />
                  </button>

                  <button
                    onClick={() => handleDelete(page.id)}
                    className="p-2 hover:bg-slate-600 rounded transition"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Info */}
      <Card className="p-4 bg-blue-500/10 border border-blue-500/30">
        <p className="text-blue-300 text-sm">
          💡 <strong>Tip:</strong> Create custom pages for your platform. Each page gets a unique
          URL slug and can be published or kept as draft. Use HTML or Markdown for formatting.
        </p>
      </Card>
    </div>
  );
}
