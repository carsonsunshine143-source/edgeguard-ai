import React, {useEffect, useState} from "react";
import {View, Text} from "react-native";
import io from "socket.io-client";

export default function App(){
  const [signals,setSignals] = useState([]);

  useEffect(()=>{
    const socket = io("http://localhost:4000");
    socket.on("signal",(data)=>setSignals(prev=>[data,...prev]));
  },[]);

  return (
    <View style={{flex:1,padding:20,backgroundColor:"#0A0A0A"}}>
      <Text style={{color:"#00C853",fontSize:22}}>EdgeGuard Signals</Text>
      {signals.map((s,i)=>(
        <Text key={i} style={{color:"#fff"}}>
          {s.symbol} - Score {s.score}
        </Text>
      ))}
    </View>
  );
}
