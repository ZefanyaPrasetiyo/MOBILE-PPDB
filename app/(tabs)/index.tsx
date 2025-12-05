import { SafeAreaView } from "react-native-safe-area-context"
import { ScrollView } from "react-native"
import BannerPPDB from "@/components/bannerhome"

export default function Home() {
  return (
    <SafeAreaView>
      <ScrollView>
        <BannerPPDB/>
      </ScrollView>
    </SafeAreaView>
  )
}