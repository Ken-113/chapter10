/* useParamsという関数を利用することで、パラメータを取得することが可能になる。React Routerの機能 idの部分 */
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import classes from "@/app/posts/[id]/Detail.module.css";
import type { MicroCmsPost } from "@/app/_types/MicroCmsPost";
import Image from "next/image";

export default function Detail() {
  const { id } = useParams();
  // なぜ[]ではなくnullなのか
  // Homeでは複数あるから配列[]Detailは記事が1件のためnull
  const [loading, setLoading] = useState(false);

  const [post, setPost] = useState<MicroCmsPost | null>(null);
  useEffect(() => {
    const fetcher = async () => {
      setLoading(true);
      const res = await fetch(
        `https://h8zpfhhstq.microcms.io/api/v1/posts/${id}`, // microCMSのエンドポイント
        {
          headers: {
            "X-MICROCMS-API-KEY": process.env.NEXT_PUBLIC_MICROCMS_API_KEY as string, // APIキーをセット
          },
        },
      );
      const data = await res.json();
      setPost(data); // dataをそのままセット
      setLoading(false);
    };

    fetcher();
  }, [id]);
  if (loading) return <div className={classes.postLoading}>読み込み中...</div>;
  // 記事が存在しない場合、postがnullまたはundefinedの場合
  if (!post) {
    return (
      <div className={classes.postError}>記事が見つかりませんでした。</div>
    );
  }

  // ローカルでの場合
  // const post = posts.find((post) => post.id === Number(id));
  // if (!post) return <div>記事が見つかりませんでした。</div>;

  return (
    <div className={classes.container}>
      <div className={classes.post}>
        <div className={classes.postImage}>
          <Image width={800} height={400} alt="" src={post.thumbnail.url} />
        </div>
        <div className={classes.postContent}>
          <div className={classes.postInfo}>
            <div className={classes.postDate}>
              {new Date(post.createdAt).toLocaleDateString()}
            </div>
            <div className={classes.postCategories}>
              {post.categories.map((category, id) => {
                return (
                  <p key={id} className={classes.postCategory}>
                    {category.name}
                  </p>
                );
              })}
            </div>
          </div>
          <p className={classes.postTitle}>{post.title}</p>
          <div
            className={classes.postBody}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </div>
    </div>
  );
}
