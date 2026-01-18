import { useForm } from "react-hook-form"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api, type CreateBlogInput } from "@/lib/api"
import { useNavigate } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// I need a Label component, but I'll simpler html label for now or create one.
// Actually proper accessiblity is good. I'll just use standard label.
import { useState } from "react"
import { ArrowLeft, Loader2 } from "lucide-react"

export function CreateBlogForm() {
    // Simple form state management without zod for speed, unless I want to install zod (shadcn typical).
    // I'll stick to react-hook-form basic usage.
    const { register, handleSubmit, formState: { errors } } = useForm<CreateBlogInput>()
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const [isSubmitting, setIsSubmitting] = useState(false)

    const mutation = useMutation({
        mutationFn: api.createBlog,
        onSuccess: (newBlog) => {
            queryClient.invalidateQueries({ queryKey: ["blogs"] })
            navigate(`/blogs/${newBlog.id}`)
        },
        onError: () => {
            setIsSubmitting(false)
        }
    })

    const onSubmit = async (data: CreateBlogInput) => {
        setIsSubmitting(true)
        // Add default mock data for missing fields if needed? Form inputs should cover it.
        // Date: ISO string
        const blogData = {
            ...data,
            date: new Date().toISOString(),
            category: typeof data.category === 'string' ? (data.category as string).split(',').map((s: string) => s.trim()) : data.category // Simple split
        }
        mutation.mutate(blogData)
    }

    return (
        <div className="h-full overflow-y-auto p-4 md:p-8 bg-muted/5">
            <div className="max-w-2xl mx-auto space-y-6">
                <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="pl-0 hover:bg-transparent hover:text-primary">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                </Button>

                <Card>
                    <CardHeader>
                        <CardTitle>Create New Blog</CardTitle>
                        <CardDescription>Fill in the details to publish a new post.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="title">
                                    Blog Title
                                </label>
                                <Input
                                    id="title"
                                    placeholder="e.g., The Future of AI"
                                    {...register("title", { required: "Title is required" })}
                                />
                                {errors.title && <p className="text-destructive text-xs">{errors.title.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="category">
                                    Category (comma separated)
                                </label>
                                <Input
                                    id="category"
                                    placeholder="TECH, FINANCE"
                                    {...register("category", { required: "Category is required" })}
                                />
                                {errors.category && <p className="text-destructive text-xs">{errors.category.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="description">
                                    Short Description
                                </label>
                                <Input
                                    id="description"
                                    placeholder="Brief overview of the content..."
                                    {...register("description", { required: "Description is required" })}
                                />
                                {errors.description && <p className="text-destructive text-xs">{errors.description.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="coverImage">
                                    Cover Image URL
                                </label>
                                <Input
                                    id="coverImage"
                                    placeholder="https://..."
                                    {...register("coverImage", { required: "Cover Image URL is required" })}
                                />
                                {errors.coverImage && <p className="text-destructive text-xs">{errors.coverImage.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" htmlFor="content">
                                    Content
                                </label>
                                <textarea
                                    id="content"
                                    className="flex min-h-[200px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    placeholder="Write your blog post here..."
                                    {...register("content", { required: "Content is required" })}
                                />
                                {errors.content && <p className="text-destructive text-xs">{errors.content.message}</p>}
                            </div>

                            <div className="flex justify-end pt-4">
                                <Button type="submit" disabled={isSubmitting}>
                                    {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {isSubmitting ? "Creating..." : "Create Post"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
