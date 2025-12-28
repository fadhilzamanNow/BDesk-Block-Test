export interface Tag {
  slug: string;
  name: string;
  url: string;
}

export interface PostQueryParams {
  q?: string;
  limit?: number;
  skip?: number;
}

export interface Post {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: {
    likes: number;
    dislikes: number;
  };
  views: number;
  userId: number;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  skip: number;
  limit: number;
}
