//import liraries
import React, { Component, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Button } from "react-native";
import RazorpayCheckout from "react-native-razorpay";

// create a component
const App = () => {
  let testApiKey = "rzp_test_xxxxxxxx";
  const [successData, setSuccessData] = useState(null);
  const [failureData, setFailureData] = useState(null);

  const payMoneyUsingRazorpay = () => {
    setSuccessData(null);
    setFailureData(null);

    try {
      var options = {
        description: "Testing Payment",
        image: require("./assets/favicon.png"),
        currency: "INR",
        key: testApiKey, // Your api key
        amount: "2000",
        name: "foo",
        prefill: {
          email: "void@razorpay.com",
          contact: "9191919191",
          name: "Razorpay Software",
        },
        theme: { color: "#F37254" },
      };
      RazorpayCheckout.open(options)
        .then((data: any) => {
          // handle success
          console.log(data, "succes data response");
          setSuccessData(data.razorpay_payment_id);
        })
        .catch((error: any) => {
          // handle failure
          console.log(error, "error catch");
          setFailureData(error?.error?.reason || error?.error?.description);
        });
    } catch (error) {
      console.error(error);
      setFailureData(error?.error);
    }
  };

  return (
    <View style={styles.container}>
      <Button title="Pay 20" onPress={payMoneyUsingRazorpay} />
      {successData && (
        <Text style={{ color: "green", marginTop: 20, fontWeight: "bold" }}>
          Payment Successful: {successData}
        </Text>
      )}
      {failureData && (
        <Text
          style={{
            color: "red",
            marginTop: 20,
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Failure Reason: {failureData}
        </Text>
      )}
    </View>
  );
};

// define your styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#2c3e50",
  },
});

//make this component available to the app
export default App;
