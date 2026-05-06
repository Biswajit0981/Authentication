import {createFileRoute} from "@tanstack/react-router";
import {useForm} from "react-hook-form";
import {useLoginUser} from "../../lib/query/mutation.js";

export const Route = createFileRoute('/auth/signin')({
    component: SignInRoute
});


function SignInRoute() {
    const {register, formState: {errors}, handleSubmit} = useForm({mode: "onBlur", defaultValues: {
        username:"roni23",
            password:"test@123"
        }});
    const {mutate, isPending} = useLoginUser();

    function handleForm(data) {
        mutate(data);
    }

    return (
        <section className="signin-shell glass">
            <div className="signin-intro">
                <p className="cat-kicker">Welcome back</p>
                <h2>Login to Chai <span>Auth</span></h2>
                <p>
                    Enter your username and password to continue your authentication journey.
                </p>
            </div>

            <form className="signin-form" onSubmit={handleSubmit(handleForm)}>
                <label htmlFor="username">
                    Username
                    <input
                        id="username"
                        type="text"
                        placeholder="Enter username"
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
                        placeholder="Enter password"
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

                <button type="submit" disabled={isPending}>
                    {isPending ? "Logging in..." : "Login"}
                </button>
            </form>
        </section>
    )
}
