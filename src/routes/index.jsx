import { createFileRoute } from '@tanstack/react-router'
import {useEffect} from "react";
import {useUserContext} from "../lib/query/Context.jsx";
import {useQuery} from "@tanstack/react-query";
import {getUser} from "../lib/api/index.js";
import {getCookie} from "../lib/utils/cookieManger.js";
import {toast} from "react-toastify";

export const Route = createFileRoute('/')({
  component: Index,
});

function Index() {
  const {user, setUser} = useUserContext();
  const cookie = getCookie('accessToken');

  const {data, error, isError, isLoading} = useQuery({
    queryKey: ['fetchUser', cookie],
    queryFn:() => getUser(cookie),
    enabled: Boolean(cookie),
  });

  useEffect(() => {
    if (!cookie) {
      setUser(null);
      return;
    }

    const fetchedUser = data?.data ?? data?.user ?? data;

    if (fetchedUser?._id) {
      setUser(fetchedUser);
      toast.success("User fetched successfully.", {toastId: "fetch-user-success"});
    }
  }, [cookie, data, setUser]);

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "Failed to fetch user.", {toastId: "fetch-user-error"});
    }
  }, [error, isError]);

  const activeUser = user && typeof user === "object" ? user : null;
  const avatarUrl = activeUser?.avatar?.url || "https://via.placeholder.com/200x200.png";
  const createdAt = activeUser?.createdAt ? new Date(activeUser.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }) : "N/A";

  const updatedAt = activeUser?.updatedAt ? new Date(activeUser.updatedAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }) : "N/A";


  return <div className="cat-index">
      <div className="relative flex flex-col w-full items-center">
        <h1>Welcome  to Chai <span className="text-pr">Auth</span></h1>
        <p>Authenticate your self here. To get <strong>Hitesh</strong> sir darsan.</p>
      </div>
    {
      isLoading ? <p>Loading user...</p> : activeUser ?
          <div className="user-card glass">
            <div className="user-card-top">
              <img src={avatarUrl} alt={`${activeUser.username} avatar`} />
              <div>
                <p className="cat-kicker">Authenticated user</p>
                <h2>{activeUser.username}</h2>
                <span>{activeUser.role || "USER"}</span>
              </div>
            </div>

            <div className="user-card-info">
              <p>
                <span>Email</span>
                {activeUser.email}
              </p>
              <p>
                <span>Login type</span>
                {activeUser.loginType}
              </p>
              <p>
                <span>Email verified</span>
                {activeUser.isEmailVerified ? "Yes" : "No"}
              </p>
              <p>
                <span>User ID</span>
                {activeUser._id}
              </p>
              <p>
                <span>Created</span>
                {createdAt}
              </p>
              <p>
                <span>Updated</span>
                {updatedAt}
              </p>
            </div>
          </div> : <p>Karlo authenticate ....</p>
    }
  </div>;
}
