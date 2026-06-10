import { Children } from "react";

export default function Dialog({ children }) {
  return (
    <div className="bg-black/40 top-0 left-0 w-full min-h-screen fixed flex items-center justify-center">
      <div className="bg-white p-4 rounded-md w-full max-w-100 m-4 h-fit">
        {children}
      </div>
    </div>
  );
}
