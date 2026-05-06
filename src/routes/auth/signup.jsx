import {createFileRoute} from "@tanstack/react-router";
import {useForm} from "react-hook-form";
import {useCreateUser} from "../../lib/query/mutation.js";

export const Route = createFileRoute('/auth/signup')({
    component: SignupRoute
});

function SignupRoute() {

    const {register, formState: {errors},  handleSubmit} = useForm({
        mode: "onBlur",
        defaultValues: {
            role: "USER"
        }
    });
    const {mutate, isPending} = useCreateUser();
    
    function handleFormData(data) {
        mutate(data);

    }


    return (
        <section className="signin-shell glass">
            <div className="signin-intro">
                <p className="cat-kicker">Create account</p>
                <h2>Join Chai <span>Auth</span></h2>
                <p>
                    Add your account details. Role is optional and stays USER unless you choose another role.
                </p>
            </div>

            <form className="signin-form" onSubmit={handleSubmit(handleFormData)}>
                <label htmlFor="email">
                    Email
                    <input
                        id="email"
                        type="email"
                        placeholder="user.email@domain.com"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Enter a valid email address"
                            }
                        })}
                    />
                    <p>{errors.email?.message}</p>
                </label>

                <label htmlFor="username">
                    Username
                    <input
                        id="username"
                        type="text"
                        placeholder="doejohn"
                        {...register("username", {
                            required: "Username is required",
                            minLength: {
                                value: 6,
                                message: "Username must be at least 6 characters"
                            },
                            maxLength: {
                                value: 16,
                                message: "Username must be less than 16 characters"
                            }
                        })}
                    />
                    <p>{errors.username?.message}</p>
                </label>

                <label htmlFor="password">
                    Password
                    <input
                        id="password"
                        type="password"
                        placeholder="test@123"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters"
                            }
                        })}
                    />
                    <p>{errors.password?.message}</p>
                </label>

                <label htmlFor="role">
                    Role
                    <select id="role" {...register("role")}>
                        <option value="USER">USER</option>
                        <option value="ADMIN">ADMIN</option>
                    </select>
                    <p></p>
                </label>

                <button type="submit" disabled={isPending}>
                    {isPending ? "Creating..." : "Create Account"}
                </button>
            </form>
        </section>
    )
}
