import React from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Bmr() {
  return (
    <ScrollView style={styles.container}>
      {/* ส่วนของ Header แสดงรูปและชื่อแอปฯ */}
      <View style={styles.headerBmr}>
        <Image
          source={{
            uri: "data:image/jpeg;base64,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",
          }}
          style={styles.imglogo}
        />
        <Text style={styles.headerTitle}>BMR Calculator</Text>
        <Text style={styles.headerSubTitle}>
          อัตราการเผาผลาญพลักงานพื้นฐานที่ร่างกายต้องการ
        </Text>
      </View>

      {/* ส่วนของการเลือกเพศ */}
      <View style={styles.genderBox}>
        <Text style={styles.genderTitle}>เพศ (Gender)</Text>
        <View style={styles.genderSelect}>
          <TouchableOpacity style={styles.btGender}>
            <Image
              source={require("@/assets/images/male.png")}
              style={styles.imgGender}
            />
            <Text>ชาย</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btGender}>
            <Image
              source={require("@/assets/images/female.png")}
              style={styles.imgGender}
            />
            <Text>หญิง</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* ส่วนของการกรอกข้อมูลส่วนตัว เช่น  น้ำหนัก ส่วนสูง */}
      <View style={styles.whBox}>
        {/* ข้อความป้อนน้ำหนัก ส่วนสูง  */}
        <View style={styles.whTitle}>
          <Text style={styles.txtwh}>น้ำหนัก (kg)</Text>
          <Text style={styles.txtwh}>ส่วนสูง (cm)</Text>
        </View>
        <View style={styles.whInput}>
          <TextInput
            style={styles.txtInput}
            placeholder="กรอกน้ำหนักของคุณ"
            keyboardType="numeric"
          />
          <TextInput
            style={styles.txtInput}
            placeholder="กรอกส่วนสูงของคุณ"
            keyboardType="numeric"
          />
        </View>
        {/* ส่วนของการกรอกอายุ */}
        <View style={styles.ageInput}>
          <Text style={[styles.txtwh, { marginVertical: 5 }]}>อายุ (ปี)</Text>
          <TextInput
            style={[styles.txtInput, { width: "100%" }]}
            placeholder="กรอกอายุของคุณ"
            keyboardType="numeric"
          />
        </View>

        {/* ส่วนของปุ่มคำนวณค่า BMR */}
        <TouchableOpacity
          style={[styles.btBmr, { width: "100%", marginVertical: 20 }]}
        >
          <Text style={{ fontFamily: "Kanit_700Bold", color: "#ffffff" }}>
            คำนวณหาค่า BMR
          </Text>
        </TouchableOpacity>
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle1}>BMR ของคุณคือ</Text>
          <Text style={styles.resultTitle2}>155215</Text>
          <Text style={styles.resultTitle3}>แคลอรี่ / วัน</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  resultTitle1: {
    color: "#000",
    fontSize: 15,
    fontFamily: "Kanit_400Regular",
  },
  resultTitle2: {
    color: "#00ffbf",
    fontSize: 30,
    fontFamily: "Kanit_400Regular",
  },
  resultTitle3: {
    color: "#949093",
    fontSize: 15,
    fontFamily: "Kanit_400Regular",
  },
  resultBox: {
    marginVertical: 15, //
    marginHorizontal: 25, //
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    paddingVertical: 25,
    fontFamily: "Kanit_400Regular",
  },
  btBmr: {
    backgroundColor: "#00ffbf",
    borderWidth: 1,
    borderColor: "#d4d4d4",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  ageInput: {
    marginVertical: 10, //ห่างบนล่าง
  },
  txtInput: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d4d4d4",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    padding: 15,
    borderRadius: 10,
  },
  whBox: {
    marginVertical: 5, //ห่างบนล่าง
    marginHorizontal: 25, //ห่างซ้ายขวา
  },
  whTitle: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  whInput: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  txtwh: {
    width: "48%",
    fontFamily: "Kanit_400Regular",
  },
  btGender: {
    width: "48%",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#d4d4d4",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 3,
    padding: 15,
    borderRadius: 10,
  },
  imgGender: {
    width: 25,
    height: 25,
  },
  genderSelect: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  genderTitle: {
    fontFamily: "Kanit_700Bold",
  },
  genderBox: {
    marginVertical: 20, //ห่างบนล่าง
    marginHorizontal: 25, //ห่างซ้ายขวา
  },
  headerSubTitle: {
    fontFamily: "Kanit_400Regular",
    position: "absolute", //ให้วางตำแหน่งเป็นอิสระ
    bottom: 20, //ให้วางตำแหน่งห่างจากด้านล่าง
    left: 20, //ให้วางตำแหน่งห่างจากด้านซ้าย
    color: "#00ffbf",
  },
  headerTitle: {
    fontFamily: "Kanit_700Bold",
    position: "absolute",
    bottom: 40,
    left: 20,
    fontSize: 28,
    color: "#00ffbf",
  },
  imglogo: {
    width: "100%",
    height: "100%",
  },
  headerBmr: {
    height: 200,
  },
  container: {
    flex: 1,
    backgroundColor: "#e3e1e1",
  },
});
