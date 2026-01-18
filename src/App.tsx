import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { BlogDictionary } from './components/BlogDictionary'
import { BlogDetail } from './components/BlogDetail'
import { CreateBlogForm } from './components/CreateBlogForm'

const queryClient = new QueryClient()

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="min-h-screen bg-background text-foreground font-sans antialiased">
          <Routes>
            <Route path="/" element={<Navigate to="/blogs" replace />} />
            <Route path="/blogs" element={<BlogDictionary />}>
              <Route index element={<div className="flex items-center justify-center h-full text-muted-foreground">Select a blog to view details</div>} />
              <Route path="new" element={<CreateBlogForm />} />
              <Route path=":id" element={<BlogDetail />} />
            </Route>
          </Routes>
        </div>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
