// Prismaのmodelで定義したCategory型をimport Category[]で型の定義ができる
import { Category } from "@/app/generated/prisma/client";
import * as React from "react";
import { useEffect } from "react";

interface Props {
  selectedCategories: Category[];
  // 親のstateを更新するための関数
  setSelectedCategories: (categories: Category[]) => void;
  disabled: boolean;
}

export const CategoriesSelect: React.FC<Props> = ({
  selectedCategories,
  setSelectedCategories,
  disabled,
}) => {
  // 最初は空でAPIから取得するため、空の配列を初期値として設定
  const [categories, setCategories] = React.useState<Category[]>([]);
  // カテゴリーの選択状態を切り替える関数
  const toggleCategory = (id: number) => {
    if (disabled) return;
    // someは条件に一致する要素があるかどうかを判定するメソッド、trueまたはfalseを返す
    const exists = selectedCategories.some((category) => category.id === id);
    // すでに選択されている場合は、親のstateを書き換えて、押下したカテゴリーのidと一致するものを除外して更新する
    if (exists) {
      // 親のstateを書き換える
      setSelectedCategories(
        // 押下したカテゴリーのidと一致するものを除外して更新する
        selectedCategories.filter((category) => category.id !== id),
      );
      return;
    }
    // 選択されていない場合は、親のstateを書き換えて、押下したカテゴリーを追加して更新する
    const category = categories.find((c) => c.id === id);
    // もし見つからなかった場合終了
    if (!category) return;
    // 選択済み配列に追加、スプレッド構文で既存の配列を展開して新しい要素を追加する
    setSelectedCategories([...selectedCategories, category]);
  };

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch("/api/admin/categories");
      const { categories } = await res.json();
      // カテゴリーだけを取得して親のstateにセットする
      setCategories(categories);
    };

    fetcher();
  }, []);

  return (
    <div className="w-full">
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          // 現在表示しているカテゴリーが選択済みかどうかを判定する
          const isSelected = selectedCategories.some(
            // 選択済みのカテゴリーのidと現在のカテゴリーのidが一致するかどうかを判定する
            (selected) => selected.id === category.id,
          );
          return (
            <button
              key={category.id}
              type="button"
              // toggleCategoryを呼び出して、押下したカテゴリーのidを渡す
              onClick={() => toggleCategory(category.id)}
              className={[
                "rounded-full border px-3 py-1 text-sm",
                isSelected
                  ? // 選択済みtrueの場合は青色のボタン、falseの場合は灰色のボタン
                    "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-300 bg-white text-gray-800",
              ].join(" ")}
            >
              {category.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
