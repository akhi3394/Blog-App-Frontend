import { useQuery } from "@tanstack/react-query"
import { api } from "@/lib/api"
import { Link, useParams } from "react-router-dom"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { PlusCircle, Search } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export function BlogList() {
    const { data: blogs, isLoading, error } = useQuery({
        queryKey: ["blogs"],
        queryFn: api.getBlogs,
    })

    const [search, setSearch] = useState("")
    const { id: activeId } = useParams()

    const filteredBlogs = blogs?.filter(blog =>
        blog.title.toLowerCase().includes(search.toLowerCase()) ||
        blog.description.toLowerCase().includes(search.toLowerCase())
    )

    if (error) {
        return <div className="p-4 text-destructive">Failed to load blogs.</div>
    }

    return (
        <div className="flex flex-col h-full">
            <div className="p-4 border-b space-y-4 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold tracking-tight">Posts</h2>
                    <Link to="/blogs/new">
                        <Button size="sm" variant="default">
                            <PlusCircle className="mr-2 h-4 w-4" />
                            New
                        </Button>
                    </Link>
                </div>
                <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search blogs..."
                        className="pl-8"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {isLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[125px] w-full rounded-xl" />
                        </div>
                    ))
                ) : filteredBlogs?.length === 0 ? (
                    <p className="text-center text-muted-foreground py-10">No blogs found.</p>
                ) : (
                    filteredBlogs?.map((blog) => (
                        <Link key={blog.id} to={`/blogs/${blog.id}`}>
                            <Card className={cn(
                                "hover:bg-accent/50 transition-colors cursor-pointer border-transparent hover:border-border",
                                activeId === String(blog.id) ? "bg-accent border-primary/20 ring-1 ring-primary/20" : "bg-card"
                            )}>
                                <CardHeader className="p-4 pb-2">
                                    <div className="flex justify-between items-start gap-2">
                                        <div className="space-y-1">
                                            {blog.category.map(c => (
                                                <Badge key={c} variant="secondary" className="mr-1 text-[10px] px-1.5 py-0">{c}</Badge>
                                            ))}
                                        </div>
                                        <span className="text-xs text-muted-foreground whitespace-nowrap">
                                            {new Date(blog.date).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <CardTitle className="text-base line-clamp-1 mt-2 mb-1">{blog.title}</CardTitle>
                                    <CardDescription className="line-clamp-2 text-xs">{blog.description}</CardDescription>
                                </CardHeader>
                            </Card>
                        </Link>
                    ))
                )}
            </div>
        </div>
    )
}
