import {
  View,
  StyleSheet,
  ImageBackground,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import React from "react";
import { Text, LinkText } from "@/components/ui";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { openLink } from "@/utils";
import ContentContainer from "./ContentContainer";
import LoadingScreen from "./commons/LoadingScreen";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  content: {
    flex: 1,
    justifyContent: "flex-start",
  },
  background: {
    flex: 1,
  },
  image: {
    width: "50%",
  },
  footer: {
    marginTop: "auto",
    alignItems: "center",
    paddingBottom: '8%',
  },
});

export default function AuthContainer(props: any & { loading?: boolean }) {
  const insets = useSafeAreaInsets()

  return (
    <View style={styles.container}>
      <LoadingScreen show={props.loading} />

      <ImageBackground
        source={require("/assets/images/background-login.png")}
        resizeMode="contain"
        resizeMethod="auto"
        className="items-center"
        imageStyle={{
          position: "absolute",
          top: -300,
          height: Dimensions.get('window').height,
        }}
        style={styles.background}
      >
        <ContentContainer className="px-0">
          <View style={{
            flex: 1,
            justifyContent: "flex-start",
            paddingTop: insets.top
          }}
            className="px-10 pt-10 pb-5 h-[100vh]"
          >
            <View className="items-center mt-[4%] p-0">
              <Image
                resizeMode="contain"
                className=""
                alt="logo"
                style={styles.image}
                source={require("/assets/images/logo.png")}
              />
            </View>

            <View className="mt-auto">{props.children}</View>

            <View style={styles.footer}>
              <Text className="mt-8 text-center text-text-extra">
                © 2023-{new Date().getFullYear()}. Phongtot Corporation.
              </Text>
            </View>
          </View>
        </ContentContainer>
      </ImageBackground>
    </View>
  );
}