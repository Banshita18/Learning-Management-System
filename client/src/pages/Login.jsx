import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "/features/api/authApi";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const Login = () => {
  
  const [loginInput, setLoginInput] = useState({email:"", password:""});
  const [signupInput, setSignupInput] = useState({ name: "", email: "", password: "", confirmPassword:"" });
  const navigate = useNavigate();
  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess,
    },
  ] = useRegisterUserMutation();
  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();
  
  const changeInputHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  }

  const handleSubmission = async (type) => {
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser;
    const response = await action(inputData);
     
    console.log("Response:", response);
    console.log(inputData);
  }
  
  useEffect(() => {
    if (registerIsSuccess && registerData) {
      toast.success(registerData.message || "Signup successful ");
       navigate("/");
    }
    if (loginIsSuccess && loginData) {
      console.log(loginData);
      toast.success(loginData.message || "Login successful");
       localStorage.setItem("token", loginData.token);
      navigate("/");
    }
    if (registerError) {
      toast.error("Signup failed");
    }
    if (loginError) {
      toast.error("Login failed");
    }
    
  }, [
    loginIsLoading,
    loginIsSuccess,
    loginData,
    loginError,
    registerIsLoading,
    registerIsSuccess,
    registerData,
    registerError
  ]);


  return (
    <div className="flex items-center justify-center h-screen">
      <Tabs defaultValue="account" className="w-[400px]">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="signup">Signup</TabsTrigger>
          <TabsTrigger value="login">Login</TabsTrigger>
        </TabsList>
        <TabsContent value="signup">
          <Card>
            <CardHeader>
              <CardTitle>Signup</CardTitle>
              <CardDescription>
                Create an account to unlock all features. It’s quick and easy!
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  value={signupInput.name}
                  placeholder="Enter your name"
                  required
                  onChange={(e) => {
                    changeInputHandler(e, "signup");
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  value={signupInput.email}
                  placeholder="Enter your email"
                  required
                  onChange={(e) => {
                    changeInputHandler(e, "signup");
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  name="password"
                  value={signupInput.password}
                  placeholder="Enter password"
                  required
                  onChange={(e) => {
                    changeInputHandler(e, "signup");
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  name="confirmPassword"
                  value={signupInput.confirmPassword}
                  placeholder="confirm password"
                  required
                  onChange={(e) => {
                    changeInputHandler(e, "signup");
                  }}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                disabled={registerIsLoading}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-all duration-300"
                onClick={() => {
                  handleSubmission("signup");
                }}
              >
                {registerIsLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please
                    wait
                  </>
                ) : (
                  "Signup"
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="login">
          <Card>
            <CardHeader>
              <CardTitle>Login</CardTitle>
              <CardDescription>
                Welcome back! Log in to continue where you left off.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  name="email"
                  value={loginInput.email}
                  id="email"
                  placeholder="Enter your email"
                  required
                  onChange={(e) => {
                    changeInputHandler(e, "login");
                  }}
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="new">Password</Label>
                <Input
                  name="password"
                  value={loginInput.password}
                  id="new"
                  type="password"
                  required
                  placeholder="Enter password"
                  onChange={(e) => {
                    changeInputHandler(e, "login");
                  }}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button
                disabled={loginIsLoading}
                className="bg-blue-900 text-white px-6 py-2 rounded-lg shadow-md hover:bg-blue-800 transition-all duration-300"
                onClick={() => handleSubmission("login")}
              >
                {loginIsLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please
                    wait
                  </>
                ) : (
                  "Login"
                )}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Login;