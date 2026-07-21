"use client";

import Link from "next/link";
// 現在表示しているURLを取得するhook
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  // 画面に描画できる全ての値の型をまとめたもの、文字列や数値も React.ReactElementはjsx要素のみ
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isSelected = (href: string) => {
    // 表示されているのが右を含む場合true
    return pathname.includes(href);
  };

  return (
    <>
      {/* サイドバー */}
      <aside className="fixed bg-gray-100 w-70 left-0 bottom-0 top-18">
        <Link
          href="/admin/posts"
          className={`p-4 block hover:bg-blue-100 ${
            isSelected("/admin/posts") && "bg-blue-100"
          }`}
        >
          記事一覧
        </Link>
        <Link
          href="/admin/categories"
          className={`p-4 block hover:bg-blue-100 ${
            isSelected("/admin/categories") && "bg-blue-100"
          }`}
        >
          カテゴリー一覧
        </Link>
      </aside>

      {/* メインエリア */}
      <div className="ml-70 p-4">{children}</div>
    </>
  );
}
