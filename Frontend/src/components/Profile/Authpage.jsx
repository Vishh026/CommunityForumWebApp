import  { useState } from 'react'

const Authpage = () => {
    const [activeTab, setActiveTab] = useState("login");
  return (
     <div className="min-h-screen flex flex-col items-center justify-center px-4">
      
      {/* Title */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-semibold flex items-center justify-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-8 w-8">
            <g fill="currentColor">
              <path d="M128 24a104 104 0 1 0 104 104A104.11 104.11 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88a88.1 88.1 0 0 1-88 88Z"></path>
              <path d="M168 96a40 40 0 0 0-80 0v64a40 40 0 0 0 80 0Zm-16 0a24 24 0 0 1-48 0v-8a24 24 0 0 1 48 0Z"></path>
            </g>
          </svg>
          CampusConnect
        </h1>
        <p className="text-gray-600">Your college community awaits.</p>
      </div>

      {/* Tabs */}
      <div className="w-full max-w-md bg-[#E0E2EB] rounded-lg flex mb-3 px-2 py-1">
        <button
          onClick={() => setActiveTab("login")}
          className={`flex-1 py-2 rounded-l-lg ${
            activeTab === "login" ? "bg-[#F0F2FF] font-medium" : "text-gray-600"
          }`}
        >
          Login
        </button>

        <button
          onClick={() => setActiveTab("signup")}
          className={`flex-1 py-2 rounded-r-lg ${
            activeTab === "signup" ? "bg-[#F0F2FF] font-medium" : "text-gray-600"
          }`}
        >
          Sign Up
        </button>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-md  rounded-xl p-6 border border-[#D1D3E0] shadow-sm">
        <h2 className="text-xl font-semibold mb-1">
          {activeTab === "signup" ? "Create an Account" : "Welcome Back"}
        </h2>
        <p className="text-gray-600 mb-4">
          {activeTab === "signup"
            ? "Join the community by creating a new account."
            : "Login to access your account."}
        </p>

        <form className="space-y-4">
          {activeTab === "signup" && (
            <div>
              <label className="text-sm">Username</label>
              <input
                type="text"
                className="w-full border border-[#D1D3E0] px-4 py-2 rounded-md"
              />
            </div>
          )}

          <div>
            <label className="text-sm">Email</label>
            <input
              type="email"
              className="w-full border border-[#D1D3E0] px-4 py-2 rounded-md"
              placeholder="m@example.com"
            />
          </div>

          <div>
            <label className="text-sm">Password</label>
            <input
              type="password"
              className="w-full border border-[#D1D3E0] px-4 py-2 rounded-md"
            />
          </div>

          <button className="w-full bg-[#5869EE] text-white py-2 rounded-md font-medium">
            {activeTab === "signup" ? "Sign Up" : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-px bg-[#D1D3E0]"></div>
          <p className="text-sm text-gray-500">OR CONTINUE WITH</p>
          <div className="flex-1 h-px bg-[#D1D3E0]"></div>
        </div>

        {/* Google Button */}
        <button className="w-full border py-2 rounded-lg flex items-center justify-center gap-3">
          <img
            className="h-5 w-5"
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt=""
          />
          Google
        </button>
      </div>
    </div>
  )
}

export default Authpage
