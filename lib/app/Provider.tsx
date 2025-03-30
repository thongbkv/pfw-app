import { useContext, createContext, type PropsWithChildren, useState, useEffect } from "react";
import { getProfile } from "@/api/main/profile";
import { useSession } from "../session/Provider";
import LoadingScreen from "@/components/commons/LoadingScreen";
import useToast from "@/hooks/useToast";
import { AutoHideProvider } from "@/hooks/useSuccess";

export const AppContext = createContext<{
  loadProfile: () => any;
  updateProfile: (data: any) => void;
  profileData?: any;
  isLoading: boolean;
}>({
  loadProfile: () => null,
  updateProfile: () => null,
  profileData: null,
  isLoading: true,
});

export function useAppContext() {
  const value = useContext(AppContext);
  if (process.env.NODE_ENV !== "production") {
    if (!value) {
      throw new Error("useSession must be wrapped in a <SessionProvider />");
    }
  }

  return value;
}

export function AppProvider({ children }: PropsWithChildren) {
  const [profileData, setProfileData] = useState<any>({});
  const [isLoading, setIsLoading] = useState(true);
  const { show: showToast } = useToast();

  useEffect(() => {
    loadProfile()
  }, [])

  const loadProfile = async () => {
    setIsLoading(true);
    try {
      const response: any = await getProfile();
      setProfileData(response.Data.User);
      setIsLoading(false);
    } catch (error: any) {
      showToast({message: error.message})
      setIsLoading(false);
    }
  }

  const updateProfile = async (data: any)=> {
    setIsLoading(true);
    try {
      // const response = await updateUser(data)
      await loadProfile();
      setIsLoading(false);
    } catch (error) {
      console.log(error);
      setIsLoading(false);
    }
  }

  return (
    <AppContext.Provider
      value={{
        loadProfile: loadProfile,
        updateProfile: updateProfile,
        profileData,
        isLoading,
      }}
    >
      <AutoHideProvider duration={1000}>
      {children}
      </AutoHideProvider>
    </AppContext.Provider>
  );
}
