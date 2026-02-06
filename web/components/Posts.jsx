'use client'
import { useEffect, useState} from "react";
import Link from 'next/link';

export default function Posts({initialPosts}) {
    const posts =initialPosts;
    return (
        <>
            <div className="mx-auto mt-10 lg:mx-0 sm:mt-6 flex items-center justify-between w-full">
                <div>
                    <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">Posts</h2>
                    <p className="mt-2 text-lg/8 text-gray-300">Take a look of what others are doing.</p>
                </div>
                <div>
                    {/* <Link href="/posts/post" className= "rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500">
                        Create New Post
                    </Link> */}
                </div>
            </div>
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10 sm:mt-10 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                {posts.map((post) => (
                    <div key={post.id} className="overflow-hidden rounded-lg bg-white shadow-sm dark:bg-gray-800/50 dark:shadow-none dark:outline dark:-outline-offset-1 dark:outline-white/10">
                        <div className="px-4 py-5 sm:p-6">
                            <article className="flex max-w-xl flex-col items-start justify-between">
                                <div className="mb-3 flex items-center gap-x-4 text-xs">
                                    <time dateTime={post.created_at} className="text-gray-400">
                                        {post.created_at}
                                    </time>
                                    <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {post.user_public_info.major}
                                    </a>
                                    
                                    <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {post.user_public_info.graduation_year}
                                    </a>
                                </div>
                                <div className="relative">
                                    <Link className="text-lg/6 font-semibold text-white hover:text-gray-300" href={`/posts/${post.id}`}>
                                        {post.title}
                                    </Link>
                                <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">These are some description of the post</p>
                                </div>
                                <div className="relative mt-8 flex items-center gap-x-4 justify-self-end">
                                    {post.user_public_info.avatar_path ? 
                                    <img alt="" src={post.user_public_info.avatar_path} className="size-10 rounded-full bg-gray-800 ring-4 ring-white sm:size-10 dark:ring-gray-900 dark:outline dark:-outline-offset-1 dark:outline-white/10"/> 
                                    : <svg fill="currentcolor" viewBox="0 0 24 24" className="size-10 rounded-full text-gray-800 bg-gray-200 ring-4 ring-white sm:size-10 dark:text-white dark:bg-gray-800 dark:ring-gray-900 dark:outline dark:-outline-offset-1 dark:outline-white/10">
                                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>}
                                    <div className="text-sm/6">
                                        <p className="font-semibold text-white">
                                            {post.user_public_info.id ?
                                                <Link href={`/discover/${post.user_public_info.id}`}>
                                                    <span className="absolute inset-0" />
                                                    {post.user_public_info.username ? post.user_public_info.username : "No Name Provided"}
                                                </Link> : "Anonymous"}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}