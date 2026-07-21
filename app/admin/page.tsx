import { redirect } from 'next/navigation'
// adminを開いたら/admin/postsが表示される
export default function Page() {
  redirect('/admin/posts')
}