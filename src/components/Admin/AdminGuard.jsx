// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";

// export default function AdminRouteGuard({ children }) {
//   const [hasAccess, setHasAccess] = useState(null);
//   const router = useRouter();

//   useEffect(() => {
//     const userType = localStorage.getItem("user_type");

//     const accessGranted = userType === "admin";

//     if (accessGranted) {
//       setHasAccess(true);
//     } else {
//       setHasAccess(false);
//       console.error("Access denied: You are not authorized to view this page.");

//       // ⏳ Redirect to login after 2 seconds
//       setTimeout(() => {
//         router.push("/login");
//       }, 2000);
//     }
//   }, [router]);

//   if (hasAccess === null)
//     return <p className="text-center mt-10 text-gray-600">Checking access...</p>;

//   if (!hasAccess) {
//     return (
//       <div className="flex flex-col items-center justify-center h-screen text-center">
//         <h1 className="text-2xl font-bold text-red-600">Access Denied 🚫</h1>
//         <p className="text-gray-600 mt-2">
//           You don’t have permission to view this page.
//         </p>
//         <p className="text-gray-400 mt-4 text-sm">
//           Redirecting you to login page...
//         </p>
//       </div>
//     );
//   }

//   return children;
// }
