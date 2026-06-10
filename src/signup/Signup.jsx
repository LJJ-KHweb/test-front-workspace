import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios"

const Signup = () => {
    const navi = useNavigate();
    const [memberId, setMemberId] = useState("");
    const [memberPwd, setMemberPwd] = useState("");
    const [memberName, setMemberName] = useState("");

    const onChangeId = (e) => {
        setMemberId(e.target.value);
        // console.log(e.target.value);
    };
    const onChangePwd = (e) => {
        setMemberPwd(e.target.value);
    };
    const onChangeName = (e) => {
        setMemberName(e.target.value);
    };

    const save = () => {
        axios.post("http://localhost/api/members", {
            memberId,
            memberPwd,
            memberName
        }).then(result => {
           if(result.status === 201){
            setTimeout(()=>{
                navi("/");
            }, 2000)
        }
        }) .catch(e => {
            console.log(e.response.data);
        });
    }

    const inputStyle = {
        width: "40%",
        height : "20px",
        border: "1px solid black",
        borderRadius: '10px',
        paddingLeft : "10px"
    }
    
    const btnStyle = {
        
    }
    
    return (
    <div style={{ display: "flex", flexDirection:"column", justifyContent: "center", alignItems: "center", height: "400px" }}>
        <h3>아이디</h3>
        <input style={inputStyle} type="text" onChange={onChangeId}/>
        <h3>비밀번호</h3>
        <input style={inputStyle} type="password" onChange={onChangePwd}/>
        <h3>이름</h3>
        <input style={inputStyle} type="text" onChange={onChangeName}/>
        <button onClick={save}>가입하기</button>
    </div>
)
}

export default Signup;