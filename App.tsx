import { FlatList, StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


const Data = [{
  id:1 , name:"git init: Initializes git in your project."
},
{
  id:2 , name:".gitignore: Crucial—add node_modules and build/ to avoid uploading junk."
},
{
  id:3 , name:"git remote add: Links your local code to your GitHub URL." 
}, {
  id:4 , name:`"git commit: Saves a snapshot with git add . then git commit -m "msg"."`},
{
  id:5 , name:"git push: Uploads your work to the cloud."
}

]


const App = () => {
  return (
    <SafeAreaView style={{flex:1,justifyContent:'center' , alignItems:'center'}} >
      <Image style={{height:100,width:130}} source={{uri:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-tvx2BFjpYmfiIBLV25XIfVZy4KhCYFLB7w&s'}} />

     <FlatList 
     data={Data}
     renderItem={({item})=>{
      return(
        <View style={styles.container}>   
          <Text> {item.id} {item.name} </Text> 
        </View>
      )
     }}
     />
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
   margin:10,
   borderWidth:1,
   padding:10,
   borderBottomColor:'darkgreen',
   borderLeftColor:'green',
   borderLeftWidth:15,borderRadius:9999,
   borderRightColor:'green',
   borderRightWidth:15,
   borderBottomWidth:5,
   borderTopColor:'darkgreen',
   borderTopWidth:5
   
  }
})