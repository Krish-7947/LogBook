import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Protected({ children, authentication = true }) {
	const navigate = useNavigate();
	const [loader, setLoader] = useState(true);
	const authStatus = useSelector(
		(state) => state.auth.status,
	);

    // authentication represents if the user needs to login to view the certian page and we check it against authStatus
	useEffect(() => {
		if (
			authentication &&
			authStatus !== authentication
		) {
			navigate("/login");
		} else if (
			!authentication &&
			authStatus !== authentication
		) {
			navigate("/");
		}
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setLoader(false);
	}, [authStatus, navigate, authentication]);

	return loader ? <h1>Loading...</h1> : { children };
}

export default Protected;
