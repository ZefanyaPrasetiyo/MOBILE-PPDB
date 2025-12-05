import { SafeAreaView, View } from "react-native";
import PpdbRegisterExpo from "@/components/formppdb";
import PeriodePendaftaran from "@/components/periodeppdb";
import { ScrollView } from "react-native-gesture-handler";

export default function Ppdb () {
    return (
        <SafeAreaView>
            <ScrollView>

            <View>
                <PeriodePendaftaran/>
                <PpdbRegisterExpo/>
            </View>
            </ScrollView>
        </SafeAreaView>
    )
}