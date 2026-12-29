import { useState, useEffect } from "react";
import { Container, PostForm } from "../components/index";
import service from "../AppWrite/config";
import { useNavigate, useParams } from "react-router-dom";

function EditPost() {
	const [post, setPost] = useState(null);
	const { slug } = useParams();
	const navigate = useNavigate();

	useEffect(() => {
		service.getPost(slug).then((data) => {
			if (data) {
				setPost(data);
			} else {
				console.error(
					"EditPost : Failed to get the post",
				);
				navigate("/");
			}
		});
	}, [slug, navigate]);

	return post ? (
		<div className="py-8">
			<Container>
				<PostForm post={post} />
			</Container>
		</div>
	) : null;
}

export default EditPost;
