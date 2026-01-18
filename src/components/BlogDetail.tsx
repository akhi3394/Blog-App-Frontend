import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { useParams } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Clock, Tag } from "lucide-react"

export function BlogDetail() {
    const { id } = useParams<{ id: string }>()

    const { data: blog, isLoading, error } = useQuery({
        queryKey: ["blog", id],
        queryFn: () => api.getBlogById(id!),
        enabled: !!id,
    })

    if (!id) {
        return (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <p>Select a blog to view details</p>
            </div>
        )
    }

    if (isLoading) {
        return (
            <div className="p-8 space-y-6 max-w-3xl mx-auto w-full">
                <Skeleton className="w-full aspect-video rounded-lg" />
                <div className="space-y-4">
                    <Skeleton className="h-10 w-3/4" />
                    <div className="flex gap-4">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-4 w-20" />
                    </div>
                    <Skeleton className="h-32 w-full" />
                </div>
            </div>
        )
    }

    if (error || !blog) {
        return (
            <div className="flex items-center justify-center h-full text-destructive">
                <p>Error loading blog details.</p>
            </div>
        )
    }

    return (
        <div className="h-full overflow-y-auto">
            <div className="max-w-4xl mx-auto bg-card min-h-full shadow-sm">
                {/* Cover Image */}
                <div className="w-full aspect-[21/9] overflow-hidden relative group">
                    <img
                        src={blog.coverImage}
                        alt={blog.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
                    <div className="absolute bottom-0 left-0 p-8 text-white">
                        <div className="flex gap-2 mb-3">
                            {blog.category.map(c => (
                                <Badge key={c} variant="secondary" className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border-none">{c}</Badge>
                            ))}
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold leading-tight">{blog.title}</h1>
                    </div>
                </div>

                <div className="p-8 md:p-12 space-y-8">
                    {/* Meta Data */}
                    <div className="flex items-center gap-6 text-sm text-muted-foreground border-b pb-6">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{new Date(blog.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Tag className="w-4 h-4" />
                            <span>{blog.category.join(", ")}</span>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="text-lg md:text-xl font-medium text-foreground/80 leading-relaxed border-l-4 border-primary pl-4 italic">
                        {blog.description}
                    </div>

                    {/* Content */}
                    <div className="prose prose-stone dark:prose-invert max-w-none leading-7 text-muted-foreground whitespace-pre-line">
                        {blog.content}
                    </div>
                </div>
            </div>
        </div>
    )
}
