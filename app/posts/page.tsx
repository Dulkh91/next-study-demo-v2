"use client";
import { useFetch } from "@/stores/useFetch";
import { useCount } from "@/stores/useCount";
import Link from "next/link";
import { useEffect } from "react";

export default function Posts() {
    const loadFetchData = useFetch((state) => state.loadFetchData); // call function
    const posts = useFetch((state) => state.posts);
    const error = useFetch((state) => state.error);
    const isloading = useFetch(state=> state.isLoading)

    const amount = useCount(state=> state.count)

    useEffect(() => {
        loadFetchData();
    }, [loadFetchData]);
    
    
    return(
        <div>
            <h1>Posts Page With in Zusand Demo <span>Counte: {amount}</span></h1>
           {isloading && <p>Loading.....</p>}
            {error && <p>{error}</p>}
            <ul className=" space-y-4">
                {posts.map((post) => (
                <li key={post.id} className=" border rounded-2xl p-6">
                    <Link href={`/posts/${post.id}`}><strong>{post.title}</strong></Link>
                </li>
                ))}
            </ul>

        
        </div>
    );
}