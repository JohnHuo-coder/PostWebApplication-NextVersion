'use client'

import { useState} from "react";
import Link from 'next/link';
 

export default function Users({initialUsers}){
	return (
        <>
            <div className="mx-auto mt-10 lg:mx-0 sm:mt-6 flex items-center justify-between w-full">
                <div>
                    <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">Discover</h2>
                    <p className="mt-2 text-lg/8 text-gray-300">Make new friends here!</p>
                </div>
            </div>
            <div className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 border-t border-gray-700 pt-10 sm:mt-10 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                <>
                {initialUsers.map((profile) => (
                    <div key={profile.id} className="overflow-hidden rounded-lg bg-white shadow-sm dark:bg-gray-800/50 dark:shadow-none dark:outline dark:-outline-offset-1 dark:outline-white/10">
                        <div className="px-4 py-5 sm:p-5">
                            <article className="flex max-w-xl flex-col items-start justify-between">
                                
                                <div className="relative mb-3 flex items-center gap-x-4 justify-self-end">
                                    {profile.avatar_path ? 
                                    <img alt="" src={profile.avatar_path} className="size-10 rounded-full bg-gray-800 ring-4 ring-white sm:size-15 dark:ring-gray-900 dark:outline dark:-outline-offset-1 dark:outline-white/10"/> 
                                    : <svg fill="currentcolor" viewBox="0 0 24 24" className="size-10 rounded-full text-gray-800 bg-gray-200 ring-4 ring-white sm:size-15 dark:text-white dark:bg-gray-800 dark:ring-gray-900 dark:outline dark:-outline-offset-1 dark:outline-white/10">
                                        <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>}
                                    <div className="text-lg/6">
                                        <p className="font-semibold text-white">
                                        <Link href={`/discover/${profile.id}`}>
                                            <span className="absolute inset-0" />
                                            {profile.username ? profile.username : "No Name Provided"}
                                        </Link>
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-x-4 text-xs">
                                    {profile.university_name ? <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {profile.university_name}
                                    </a> : null}

                                    {profile.school ? <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {profile.school}
                                    </a> : null}

                                    <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {profile.major}
                                    </a>
                                    
                                    <a
                                        href="#"
                                        className="relative z-10 rounded-full bg-gray-800/60 px-3 py-1.5 font-medium text-gray-300 hover:bg-gray-800"
                                    >
                                        {profile.graduation_year}
                                    </a>
                                </div>
                                <div className="relative">
                                    <h3 className="mt-3 text-md/6 font-semibold text-white hover:text-gray-300">
                                        Bio
                                    </h3>
                                    {profile.bio ? <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">{profile.bio}</p> : <p className="mt-5 line-clamp-3 text-sm/6 text-gray-400">This user doesn't have a bio yet</p>}
                                </div>
                            </article>
                        </div>
                    </div>
                ))}
                </>
            </div>
        </>
    )
}