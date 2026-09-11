import { useAuth0 } from "@auth0/auth0-react";

import Dashboard from "./pages/dashboard";


function App() {

  const {
    isAuthenticated,
    isLoading,
    loginWithRedirect,
    logout
  } = useAuth0();


  if (isLoading) {

    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    );

  }


  if (!isAuthenticated) {

    return (

      <div className="flex min-h-screen items-center justify-center bg-white">

        <div className="w-full max-w-md rounded-2xl border border-gray-100 p-8 text-center shadow-sm">

          <h1 className="text-3xl font-bold text-gray-900">
            Weather Comfort Analytics
          </h1>

          <p className="mt-3 text-gray-500">
            Login to access the weather dashboard.
          </p>

          <button
            onClick={() => loginWithRedirect()}
            className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white"
          >
            Login
          </button>

        </div>

      </div>

    );

  }


  return (

    <div>

      <div className="flex justify-end border-b p-4">

        <button
          onClick={() =>
            logout({
              logoutParams: {
                returnTo: window.location.origin
              }
            })
          }
          className="rounded-xl bg-gray-900 px-5 py-2 text-white"
        >
          Logout
        </button>

      </div>

      <Dashboard />

    </div>

  );

}


export default App;