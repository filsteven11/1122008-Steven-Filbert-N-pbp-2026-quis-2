export interface Post {
  id: string;
  username: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface Comment {
  id: string;
  postId: string;
  userName: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
}

export interface PostComments extends Post {
  comments: Comment[];
}

export interface CreatePost {
  username: string;
  title: string;
  content: string;
}

export interface UpdatePost {
  title?: string;
  content?: string;
}

export interface CreateComment{
  postId: string;
  userName: string;
  content: string;
}

export interface UpdateComment {
  content: string;
}