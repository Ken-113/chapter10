// React.FCを使うために必要
import React from "react";
import { CategoriesSelect } from "./CategoriesSelect";
import { Category } from "@/app/generated/prisma/client";

interface Props {
  mode: "new" | "edit";
  title: string;
  // タイトルを書き換える関数
  setTitle: (title: string) => void;
  content: string;
  setContent: (content: string) => void;
  thumbnailUrl: string;
  setThumbnailUrl: (thumbnailUrl: string) => void;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  // 更新、作成ボタン押下時に呼ばれる
  onSubmit: (e: React.FormEvent) => void;
  // 削除ボタン押下時に呼ばれる
  onDelete?: () => void;
  // 入力ができるかどうか、trueの場合入力不可、falseの場合入力可能
  disabled: boolean;
}
// propsを受け取る
export const PostForm: React.FC<Props> = ({
  // 分割代入をして一括で取り出している props.titleのように書かなくて済む
  mode,
  title,
  setTitle,
  content,
  setContent,
  thumbnailUrl,
  setThumbnailUrl,
  categories,
  setCategories,
  onSubmit,
  onDelete,
  disabled,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <label
          // ラベルをクリックすると対応する入力欄にフォーカスが移動する 対応するidが必要
          htmlFor="title"
          className="block text-sm font-medium text-gray-700"
        >
          タイトル
        </label>
        <input
          type="text"
          id="title"
          value={title}
          // 入力欄の値が変わったときに呼ばれる関数 e.target.valueで入力された値を取得
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-200 p-3"
          disabled={disabled}
        />
      </div>
      <div>
        <label
          htmlFor="content"
          className="block text-sm font-medium text-gray-700"
        >
          内容
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-200 p-3"
          disabled={disabled}
        />
      </div>
      <div>
        <label
          htmlFor="thumbnailUrl"
          className="block text-sm font-medium text-gray-700"
        >
          サムネイルURL
        </label>
        <input
          type="text"
          id="thumbnailUrl"
          value={thumbnailUrl}
          onChange={(e) => setThumbnailUrl(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-200 p-3"
          disabled={disabled}
        />
      </div>
      <div>
        <label
          htmlFor="thumbnailUrl"
          className="block text-sm font-medium text-gray-700"
        >
          カテゴリー
        </label>
        <CategoriesSelect
          selectedCategories={categories}
          setSelectedCategories={setCategories}
          disabled={disabled}
        />
      </div>
      <button
        type="submit"
        className="py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        disabled={disabled}
      >
        {/* モデルがnewの場合は「作成」、editの場合は「更新」と表示される */}
        {mode === "new" ? "作成" : "更新"}
      </button>
      {/* editモードの場合のみ削除ボタンを表示 */}
      {mode === "edit" && (
        <button
          type="button"
          className="py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ml-2"
          onClick={onDelete}
          disabled={disabled}
        >
          削除
        </button>
      )}
    </form>
  );
};
