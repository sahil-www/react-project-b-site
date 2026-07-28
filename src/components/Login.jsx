import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { action1Login } from "../store/authSlice";
import Button from "./Button";
import Logo from "./Logo";
import Input from "./Input";
import { useDispatch } from "react-redux";
import authService from "../services/auth"
import {useForm} from "react-hook-form"

function Login(){
    return (
        <div>
            <h1> THIS IS THE LOGIN PAGE </h1>
        </div>
    )
}

export default Login;