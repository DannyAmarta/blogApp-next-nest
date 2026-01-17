"use server";
import { print } from "graphql";
import { authFetchGraphql, fetchGraphQL } from "../fetchGraphQL";
import { CREATE_POST_MUTATION, DELETE_POST_MUTATION, GET_POST_BY_ID, GET_POSTS, GET_USER_POSTS, UPDATE_POST_MUTATION } from "../gqlQueries";
import { Post } from "../types/modelTypes.d";
import { transformTakeSkip } from "../helpers";
import { PostFormState } from "../types/formState";
import { PostFormSchema } from "../zodSchemas/postFormSchema";
import { uploadThumbnail } from "../upload";

export const fetchPosts = async ({
    page, 
    pageSize
}:{
    page?: number;
    pageSize?: number;
}) => {
    const {skip, take} = transformTakeSkip({page, pageSize})
    const data = await fetchGraphQL(print(GET_POSTS), {skip, take});

    return {
        posts: data.posts as Post[], 
        totalPosts: data.postCount
    }
}

export const fetchPostById = async (id: number) => {
    const data = await fetchGraphQL(print(GET_POST_BY_ID), { id })
    return data.getPostById as Post
}

export async function fecthUserPosts({
    page,
    pageSize
} : {
    page?:number; 
    pageSize?: number
}){
    const { take, skip } = transformTakeSkip({page, pageSize})
    const data = await authFetchGraphql(print(GET_USER_POSTS), {
        take,// jadi di sini kta gaperlu pass userId karena jwtContext
        skip
    })

    return {
        posts: data.getUserPosts as Post[],
        totalPosts: data.userPostCount as number
    }
}

export async function saveNewPost(
    state: PostFormState, 
    formData: FormData
) :Promise<PostFormState> {
    const validatedFields = PostFormSchema.safeParse(
        Object.fromEntries(formData.entries())
    )
    
    if(!validatedFields.success)
        return{
            data: Object.fromEntries(formData.entries()),
            errors: validatedFields.error.flatten().fieldErrors
        }
    
    //nanti ke suppabase
    let thumbnailUrl = ""

    if(validatedFields.data.thumbnail)
        thumbnailUrl = await uploadThumbnail(validatedFields.data.thumbnail)
    

    const data = await authFetchGraphql(print(CREATE_POST_MUTATION), {
        input: {
            ...validatedFields.data,
            thumbnail: thumbnailUrl,
        },
    })

    if (data) return { message: "Success! New Post Saved", ok: true }
    return { 
        message: "Oops, Something Went Wrong!", 
        data: Object.fromEntries(formData.entries())
    }
}

export async function updatePost(
    state: PostFormState, 
    formData: FormData
): Promise<PostFormState>{
    const validatedFields = PostFormSchema.safeParse(
        Object.fromEntries(formData.entries())
    )
    
    if(!validatedFields.success)
        return{
            data: Object.fromEntries(formData.entries()),
            errors: validatedFields.error.flatten().fieldErrors
        };
    
    const {thumbnail, ...inputs} = validatedFields.data;        

    let thumbnailUrl = "";

    if(thumbnail)
        thumbnailUrl = await uploadThumbnail(thumbnail)

    const data = await authFetchGraphql(print(UPDATE_POST_MUTATION), {
        input:{
            ...inputs,
            ...(thumbnailUrl && {thumbnail:thumbnailUrl})
        }
    })
    
    if (data) return { message: "Success! New Post Saved", ok: true }
    return { 
        message: "Oops, Something Went Wrong!", 
        data: Object.fromEntries(formData.entries())
    }
}

export async function deletePost(postId: number){
    const data = await authFetchGraphql(print(DELETE_POST_MUTATION), {
        postId
    })
    return data.deletePost
}