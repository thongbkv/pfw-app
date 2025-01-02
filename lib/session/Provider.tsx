import { useContext, createContext, type PropsWithChildren, useEffect } from "react";
import { useStorageState } from "./useStorageState";
import { confirmLoginOTP, loginByPassword } from "@/api/auths";

const AuthContext = createContext<{
  signInByOTP: (phone: string, otpCode: string) => Promise<any>;
  signInByPassword: (
    username: string,
    password: string
  ) => Promise<any>;
  signOut: () => void;
  session?: string | null;
  isLoading: boolean;
}>({
  signInByOTP: async (phone: string, otpCode: string) => ({

  }),
  signInByPassword: async (username: string, password: string) => ({

  }),
  signOut: () => null,
  session: null,
  isLoading: false,
});

// This hook can be used to access the user info.
export function useSession() {
  const value = useContext(AuthContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }

  return value;
}

export function SessionProvider({ children }: PropsWithChildren) {
  const [[isLoading, session], setSession] = useStorageState("session");
  // useEffect(() => {
  //   setSession(null)
  // }, [])

  return (
    <AuthContext.Provider
      value={{
        signInByOTP: async (phone, otpCode) => {
          const response = await confirmLoginOTP(phone, otpCode);
          setSession(response.Token);

          return response;
        },
        signInByPassword: async (username, password) => {
          const response = await loginByPassword(username, password);
          setSession(response.Token);

          return response
        },
        signOut: () => {
          setSession(null);
        },
        session,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
