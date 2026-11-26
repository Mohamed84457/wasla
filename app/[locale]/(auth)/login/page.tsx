// components
import LoginForm from "./components/loginForm";
import LoginPanel from "./components/loginPanel";


export default function LoginPage() {



  return (
    <main className="w-full min-h-screen  flex flex-col justify-center items-center  ">
      <div className=" h-3/5 w-4/5 grid grid-cols-1 lg:grid-cols-2 ">
        {/* form */}
        <div className="h-full  w-full   ">
          <LoginForm />
        </div>
        {/*login Panel */}
        <div className="hidden lg:block w-full bg-primar ">
          <LoginPanel />
        </div>
      </div>
    </main>
  );
}
