import { use, useEffect, useState} from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { AuthContext } from '../contexts/AuthContext';
import axios from 'axios';
// import Loading from "../components/Loading"
import Swal from 'sweetalert2';

const Register = () => {
    const { user, GoogleSignIn, createUser, updateUser, setloading, setUser } = use(AuthContext);
    const location = useLocation()



    const navigate = useNavigate()
    const [ErrorMessage, SetErrorMessage] = useState('')

    useEffect(() => {
        if (location.pathname.includes('register')) {
            document.title = 'Register'
        }

    }, [location.pathname])



    const handleRegister = (e) => {
        e.preventDefault()

        const form = e.target
        const formData = new FormData(form)

        const { email, password, name, Photo_url, ...restFormData } = Object.fromEntries(formData.entries())

        const pasRegEx = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/
        if (pasRegEx.test(password) === false) {
            Swal.fire({
                icon: "warning",
                title: "Weak Password",
                text: `
          Password must contain:<br>
          • At least <b>1 uppercase</b> letter<br>
          • At least <b>1 lowercase</b> letter<br>
          • At least <b>1 special character</b> (!@#$%^&*)<br>
          • And at least it has to be <b>6 characters</b> long
        `,
            });
            return;
        }


        SetErrorMessage('')

        createUser(email, password)
            .then(result => {
                // const user = result.user
                console.log(result.user)

                const userProfile = {
                    email, Photo_url, name, ...restFormData,
                }
                updateUser({
                    displayName: name,email,
                    photoURL: Photo_url
                }).then((res) => {
                    console.log(res)
                    setloading(false)
                    axios.post('https://leaflight-server.vercel.app/users', userProfile)
                        .then(res => {
                            toast.success('account created successfully')
                            setUser({
                                ...user, displayName: name,email,
                                photoURL: Photo_url
                            })
                            navigate('/')
                            console.log('data added to database successfully', res.data)
                        })

                })
            })
            .catch(error => {
                console.log(error.message)
                SetErrorMessage(error.message)
            })

    }

    const handleGoogle = () => {
        GoogleSignIn()
            .then(result => {
                console.log(result.user)
                navigate(location.state || '/')
            })
            .catch(error => {
                console.log(error.message)
            })
    }

    // if (loading) {
    //     return <Loading />
    // }

    console.log(user)
    return (
        <div className="card mt-4 bg-green-200 mx-auto w-full max-w-sm shrink-0 shadow-2xl">
            <h1 className="text-3xl pt-4 text-center font-bold">Register</h1>
            <div className="card-body">
                <form onSubmit={handleRegister} className="fieldset">
                    <label className="label">Name</label>
                    <input type="name" name='name' className="input" placeholder="Name" required />
                    <label className="label">Photo url</label>
                    <input type="text" name='Photo_url' className="input" placeholder="Type your Photo url" required />
                    <label className="label">Email</label>
                    <input type="email" name='email' className="input" placeholder="Email" />
                    <label className="label">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <p>Already have an account? please <Link to='/login' className='text-blue-500 underline'>Login</Link></p>
                    <button className="btn btn-neutral mt-4">Register</button>
                    {
                        ErrorMessage && <p className='text-danger-500'>{ErrorMessage}</p>
                    }

                </form>
                <button onClick={handleGoogle} className="btn bg-white text-black border-[#e5e5e5]">
                    <svg aria-label="Google logo" width="16" height="16" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g><path d="m0 0H512V512H0" fill="#fff"></path><path fill="#34a853" d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"></path><path fill="#4285f4" d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"></path><path fill="#fbbc02" d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"></path><path fill="#ea4335" d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"></path></g></svg>
                    Login with Google
                </button>
            </div>
        </div>
    );
};

export default Register;