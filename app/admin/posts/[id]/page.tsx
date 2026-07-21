'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { PostForm } from '@/app/admin/posts/_components/PostForm'
import { Category} from '@/app/generated/prisma/client'
import { PostShowResponse } from '@/app/api/admin/posts/[id]/route'



export default function Page() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [thumbnailUrl, setThumbnailUrl] = useState('')
  const [categories, setCategories] = useState<Category[]>([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { id } = useParams()
  const router = useRouter()


//   更新
  const handleSubmit = async (e: React.FormEvent) => {
    // フォームのデフォルトの動作をキャンセルします。フォームの送信を防ぎ、ページのリロードを防ぐために使用される
    e.preventDefault()

    try {
      setIsSubmitting(true)

      await fetch(`/api/admin/posts/${id}`, {
        method: 'PUT',
        // 送るデータはjsonの宣言
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, content, thumbnailUrl, categories }),
      })

      alert('記事を更新しました。')
    } catch (error) {
      console.error('記事の更新に失敗しました:', error)
      alert('記事の更新に失敗しました。')
    //   成功失敗問わず実行される
    } finally {
        // 送信終了
      setIsSubmitting(false)
    }

  }

//   削除
  const handleDeletePost = async () => {
    if (!confirm('記事を削除しますか？')) return

    try {
      setIsSubmitting(true)
      await fetch(`/api/admin/posts/${id}`, {
        method: 'DELETE',
      })

      alert('記事を削除しました。')
    //   削除後記事一覧に戻る
      router.push('/admin/posts')
    } catch (error) {
      console.error('記事の削除に失敗しました:', error)
      alert('記事の削除に失敗しました。')
    } finally {
      setIsSubmitting(false)
    }
  }

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(`/api/admin/posts/${id}`)
      const { post }: PostShowResponse = await res.json()
      setTitle(post.title)
      setContent(post.content)
      setThumbnailUrl(post.thumbnailUrl)
      setCategories(post.postCategories.map((pc) => pc.category))
    }

    fetcher()
  }, [id])

  return (
    <div className="container mx-auto px-4">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-4">記事編集</h1>
      </div>

      <PostForm
        mode="edit"
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        thumbnailUrl={thumbnailUrl}
        setThumbnailUrl={setThumbnailUrl}
        categories={categories}
        setCategories={setCategories}
        onSubmit={handleSubmit}
        onDelete={handleDeletePost}
        disabled={isSubmitting}
      />
    </div>
  )
}