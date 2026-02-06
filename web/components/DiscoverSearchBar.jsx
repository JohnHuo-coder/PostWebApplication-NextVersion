'use client'

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"


export default function SearchBar(){
    const router = useRouter()
    const params = useSearchParams()
    const [value, setValue] = useState(params.get("q") ?? "")
    const onSearch = () => {
        router.push(`/discover?q=${encodeURIComponent(value)}`)
    }
    return (
        <div className="h-full w-full">
            <div className="mx-auto flex max-w-md gap-x-4">
                <label htmlFor="keyword" className="sr-only">
                    Enter username
                </label>
                <input
                    id="keyword"
                    type="search"
                    placeholder="Enter username"
                    value={value} 
                    onChange={(e) => setValue(e.target.value)}
                    className="min-w-0 flex-auto rounded-md bg-white px-3.5 py-2 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6 dark:bg-white/5 dark:text-white dark:outline-white/10 dark:focus:outline-indigo-500"
                />
                <button
                    onClick={onSearch}
                    className="flex-none rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
                >
                    Search
                </button>
            </div>
        </div>
    )
}
