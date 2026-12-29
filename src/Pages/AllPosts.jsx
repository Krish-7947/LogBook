import { useState, useEffect } from "react";
import service from "../AppWrite/config";
import { Container, PostCard } from "../components/index";

function AllPosts() {
	const [posts, setPosts] = useState([]);
	useEffect(() => {
		service.getPosts().then((data) => {
			if (data) setPosts(data.documents);
		});
	}, []);
	return (
		<div className="w-full py-8">
			<Container>
				<div className="flex flex-wrap">
					{posts.map((post) => (
						<div
							key={post.$id}
							className="p-2 w-1/4">
							<PostCard {...post} />
						</div>
					))}
				</div>
			</Container>
		</div>
	);
}

export default AllPosts;
