import { useDispatch } from "react-redux";
import authService from "../../AppWrite/auth";
import { logout } from "../../store/authSlice";

function LogOutButton() {
	const dispatch = useDispatch();
	const logOutHnadler = () => {
		authService.logout().then(() => {
			dispatch(logout());
		});
	};
	return (
		<button
			className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
			onClick={logOutHnadler}>
			Log Out
		</button>
	);
}

export default LogOutButton;
