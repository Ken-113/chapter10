export type Category = {
  id: number;
  name: string;
};

export type PostCategory = {
  category: Category;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  thumbnailUrl: string;
  createdAt: string;
  updatedAt: string;
  postCategories: PostCategory[];
};