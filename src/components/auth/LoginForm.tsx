// export const LoginForm = () => {
//   const LoginFunc = () => {};
//   return (
//     <form action={LoginFunc} className="">
//       <div>
//         <label htmlFor="">Username:</label>
//         <input
//           type="text"
//           name="username"
//           id="username"
//           className=""
//           placeholder="enter ur username..."
//         />
//       </div>

//       <div>
//         <label htmlFor="">password:</label>
//         <input
//           type="password"
//           name="password"
//           id="password"
//           className=""
//           placeholder="enter ur password..."
//         />
//       </div>

//       <div className="">
//         <button>Cancel</button>
//         <button>Login</button>
//       </div>
//     </form>
//   );
// };

export const LoginForm = () => {
  const LoginFunc = () => {};
  return (
    <form action={LoginFunc} className="w-full flex flex-col gap-5">
      <div>
        <label htmlFor="" className="text-lg font-semibold">
          Username:
        </label>
        <input
          type="text"
          name="username"
          id="username"
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter ur username..."
        />
      </div>

      <div>
        <label htmlFor="" className="text-lg font-semibold">
          password:
        </label>
        <input
          type="password"
          name="password"
          id="password"
          rounded-md
          className="w-full border border-gray-300 p-2 rounded-md bg-white"
          placeholder="enter ur password..."
        />
      </div>

      <div className="flex gap-3">
        <button className="p-2 bg-red-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-red-900">
          Cancel
        </button>
        <button className="p-2 bg-teal-800 text-white flex-1 rounded-md cursor-pointer transition hover:scale-90 hover:bg-teal-900">
          Login
        </button>
      </div>
    </form>
  );
};
