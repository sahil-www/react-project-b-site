import {useDispatch} from "react-redux";
import authService from "../../services/auth";
import {reducer2Logout} from "../../store/authSlice";

function LogoutBtn() {
    const dispatch = useDispatch()
    function logoutHandler() {
        authService.logOut().then( () => dispatch(reducer2Logout())).catch( (reason) => console.log("Error :: Logout Handler ::  ", reason))
    }

    return (<button 
        className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
        type="button" onClick={logoutHandler}>Log Out</button>)
}

export default LogoutBtn;