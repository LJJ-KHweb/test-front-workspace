
import Signup from "../../../src/signup/Signup";
import { Bar, Brand, Dot, Inner, Login, Nav, NavLink } from "./Header.styles";
import { useNavigate } from "react-router-dom";


const Header = () =>{
    const navi = useNavigate();

    const onSignup = () => {
        navi("/signup");
    }

    return (
        <Bar>
            <Inner>
                <Brand>
                    테스트 <Dot/>
                </Brand>

                <Nav>
                    <NavLink onClick={onSignup}>회원가입</NavLink>
                    <Login>로그인</Login>
                </Nav>                
            </Inner>

        </Bar>
    );
}
export default Header;