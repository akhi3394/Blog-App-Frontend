import { Outlet } from 'react-router-dom'
import { BlogList } from './BlogList'

export function BlogDictionary() {
    return (
        <div className="flex h-screen w-full overflow-hidden bg-background">
            <aside className="w-full md:w-[350px] lg:w-[400px] border-r bg-muted/10 relative flex flex-col">
                <BlogList />
            </aside>
            <main className="flex-1 overflow-y-auto relative bg-background/50">
                <Outlet />
            </main>
        </div>
    )
}
