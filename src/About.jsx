// // src/About.jsx
// import React, { useState, useRef, useCallback, useEffect } from "react";
// import { Virtuoso } from "react-virtuoso";

// export default function About() {
//   const PAGE_SIZE = 10;               // items per page
//   const pageRef = useRef(1);         // current page (ref to avoid stale deps)
//   const abortRef = useRef(null);     // to cancel fetches
//   const loadingRef = useRef(false);  // prevents concurrent fetches

//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [noMore, setNoMore] = useState(false);

//   const fetchPage = useCallback(async () => {
//     if (loadingRef.current || noMore) return;
//     loadingRef.current = true;
//     setLoading(true);

//     // Abort previous fetch if any
//     if (abortRef.current) abortRef.current.abort();
//     const controller = new AbortController();
//     abortRef.current = controller;

//     try {
//       const page = pageRef.current;
//       const url = `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${PAGE_SIZE} `;
//       const res = await fetch(url, { signal: controller.signal });

//       if (!res.ok) throw new Error(`HTTP ${res.status}`);

//       const data = await res.json();

//       if (!data || data.length === 0) {
//         setNoMore(true);
//       } else {
//         setItems(prev => [...prev, ...data]);
//         // if returned less than PAGE_SIZE -> last page
//         if (data.length < PAGE_SIZE) setNoMore(true);
//         pageRef.current += 1; // advance page
//       }

//       console.log("Loaded page", page);
//     } catch (err) {
//       if (err.name === "AbortError") {
//         console.log("Fetch aborted");
//       } else {
//         console.error("Fetch error:", err);
//       }
//     } finally {
//       loadingRef.current = false;
//       setLoading(false);
//     }
//   }, [noMore]);

//   // initial load
//   useEffect(() => {
//     fetchPage();
//     return () => {
//       if (abortRef.current) abortRef.current.abort();
//     };
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   return (
//     <div style={{ margin: 20 }}>
//       <h2>Virtualized paginated list (react-virtuoso)</h2>

//       <div style={{ height: 500, border: "1px solid #ddd" }}>
//         <Virtuoso
//           style={{ height: "100%" }}
//           data={items}
//           endReached={() => {
//             // triggered when user scrolls near the end
//             fetchPage();
//           }}
//           itemContent={(index, user) => {
//             if (!user) return null;
//             return (
//               <div
//                 style={{
//                   padding: 12,
//                   borderBottom: "1px solid #eee",
//                   background: "#fff",
//                 }}
//               >
//                 <h4 style={{ margin: 0 }}>{user.name}</h4>
//                 <p style={{ margin: "6px 0 0 0", fontSize: 14 }}>
//                   {user.email} — {user.phone}
//                 </p>
//               </div>
//             );
//           }}
//           components={{
//             Footer: () =>
//               loading ? (
//                 <div style={{ padding: 12, textAlign: "center" }}>Loading...</div>
//               ) : noMore ? (
//                 <div style={{ padding: 12, textAlign: "center", color: "#666" }}>
//                   No more items
//                 </div>
//               ) : null,
//           }}
//         />
//       </div>

//       {/* Optional manual load button for testing / accessibility */}
//       {!noMore && (
//         <div style={{ marginTop: 12, textAlign: "center" }}>
//           <button
//             onClick={() => fetchPage()}
//             disabled={loading}
//             style={{ padding: "8px 12px" }}
//           >
//             {loading ? "Loading..." : "Load more"}
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }


import { Virtuoso } from 'react-virtuoso';
import { useState, useEffect } from 'react';
 
function About() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
 
  const loadMore = async () => {
    if (loading) return;
    setLoading(true);
    try {
      const response = await fetch(
     `https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=10`
      );
      const data = await response.json();
      setUsers(prev => [...prev, ...data]);
      setPage(prev => prev + 1);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };
 
  // Load initial users
  useEffect(() => {
    loadMore();
  }, []);
 
  return (
<Virtuoso
      style={{ height: '500px' }}
      data={users}
      endReached={loadMore}
      itemContent={(index, user) => (
<div style={{ 
          padding: '20px', 
          borderBottom: '1px solid #eee',
          backgroundColor: '#fff'
        }}>
<h3>{user.name}</h3>
<p>Email: {user.email}</p>
<p>Phone: {user.phone}</p>
</div>
      )}
      components={{
        Footer: () => loading && (
<div style={{ padding: '20px', textAlign: 'center' }}>
            Loading users...
</div>
        )
      }}
    />
  );
}
 
export default About;