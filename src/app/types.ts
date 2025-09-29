export enum Roles{
  ROLE_ADMIN="ROLE_ADMIN",
  ROLE_USER="ROLE_USER",
  ROLE_MODERATOR="ROLE_MODERATOR"
}
export type User = {
  id?:number | undefined,
  username:string | undefined,
  email?:string,
  password?:string,
  roles?: Roles,
  accessToken:string
}

export interface LoginReq{
  username: string | null | undefined;
  password: string | null | undefined;
};

export interface SignupReq{
  username: string | null | undefined;
  password: string | null | undefined;
  email: string | null| undefined
  roles?:Roles[]
};

export interface Story {
  user: string;
  content: string;
}

export type Group = {
  id?:string,
  name:string | null | undefined,
  descrizione:string | null | undefined,
  members?:User[] | undefined,
  postIds?:string[] | undefined,
  isMember?:boolean
}

export interface TrendingItem {
  tag: string;
  count: number;
}

export interface ExploreItem {
  title: string;
  postsCount: number;
}


export type Post = {
    id?:string ,
    titolo:string | null | undefined;
    descrizione:string | null | undefined;
    pubblicatoDa:string | null | undefined;
    createdAt:Date,
    groups?:Group[]
}

export interface JWT{
    sub:number,
    username:string,
    iat:string,
    exp:string,
    roles:Roles[]
}

export type Comment = {
  id:number,
  postId:string,
  userId?:number,
  username:string,
  text:string,
  createdAt:Date
}
export type Like = {
    id: number,
    userId: number,
    postId: string,
    createdAt: Date
}

export enum Urls{
    POST_SERVICE_BASE_URL = 'http://localhost:9112/api/posts',
    AUTH_SERVICE_BASE_URL = 'http://localhost:9111/api/auth',
    USER_SERVICE_BASE_URL = 'http://localhost:9111/api/users',
    FOLLOWS_SERVICE_BASE_URL = 'http://localhost:9113/api/follows',
    LIKES_SERVICE_BASE_URL = 'http://localhost:9113/api/likes',
    COMMENTS_SERVICE_BASE_URL = 'http://localhost:9113/api/comments',
    GROUPS_SERVICE_BASE_URL = 'http://localhost:9114/api/groups',
}

export type Follow = {
  id:number,
  followeeId:number,
  followerId:number,
  createdAt:Date
}