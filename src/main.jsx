import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store/store.js";
import "./index.css";
import App from "./App.jsx";
import {
	createBrowserRouter,
	createRoutesFromElements,
	Route,
	RouterProvider,
} from "react-router-dom";
import {
	AddPost,
	AllPosts,
	EditPost,
	Home,
	Login,
	Post,
	SignUp,
} from "./Pages/index.js";
import { AuthLayout } from "./components/index.js";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//     children: [
//         {
//             path: "/",
//             element: <Home />,
//         },
//         {
//             path: "/login",
//             element: (
//                 <AuthLayout authentication={false}>
//                     <Login />
//                 </AuthLayout>
//             ),
//         },
//         {
//             path: "/signup",
//             element: (
//                 <AuthLayout authentication={false}>
//                     <Signup />
//                 </AuthLayout>
//             ),
//         },
//         {
//             path: "/all-posts",
//             element: (
//                 <AuthLayout authentication>
//                     {" "}
//                     <AllPosts />
//                 </AuthLayout>
//             ),
//         },
//         {
//             path: "/add-post",
//             element: (
//                 <AuthLayout authentication>
//                     {" "}
//                     <AddPost />
//                 </AuthLayout>
//             ),
//         },
//         {
//             path: "/edit-post/:slug",
//             element: (
//                 <AuthLayout authentication>
//                     {" "}
//                     <EditPost />
//                 </AuthLayout>
//             ),
//         },
//         {
//             path: "/post/:slug",
//             element: <Post />,
//         },
//     ],
// },
// ])

const router = createBrowserRouter(
	createRoutesFromElements(
		<Route path="/" element={<App />}>
			{/* Anyone can visit */}
			<Route index element={<Home />} />
			<Route path="post/:slug" element={<Post />} />

			{/* Guests only */}
			<Route
				path="login"
				element={
					<AuthLayout authentication={false}>
						<Login />
					</AuthLayout>
				}
			/>
			<Route
				path="signup"
				element={
					<AuthLayout authentication={false}>
						<SignUp />
					</AuthLayout>
				}
			/>

			{/* Logged-in users only */}
			<Route
				path="all-posts"
				element={
					<AuthLayout authentication>
						<AllPosts />
					</AuthLayout>
				}
			/>
			<Route
				path="add-post"
				element={
					<AuthLayout authentication>
						<AddPost />
					</AuthLayout>
				}
			/>
			<Route
				path="edit-post/:slug"
				element={
					<AuthLayout authentication>
						<EditPost />
					</AuthLayout>
				}
			/>
		</Route>,
	),
);

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<Provider store={store}>
			<RouterProvider router={router} />
		</Provider>
	</StrictMode>,
);
