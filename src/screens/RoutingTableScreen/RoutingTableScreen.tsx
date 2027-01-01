import React from 'react';
import {ScrollView, View, Switch, Pressable} from 'react-native';
import {Text} from 'react-native-paper';
import {observer} from 'mobx-react-lite';
import {routingTableStore} from '../../store/RoutingTableStore';
export const RoutingTableScreen: React.FC = observer(() => (
  <ScrollView style={{flex:1,backgroundColor:'#f2f2f7'}} contentContainerStyle={{padding:16}}>
    <Text style={{fontSize:26,fontWeight:'700',marginBottom:4}}>Routing Table</Text>
    <Text style={{color:'#6f6a7a',marginBottom:16}}>Active tags the router can call. Turn a tag off and models stop using it.</Text>
    <View style={{backgroundColor:'#fff',borderRadius:26,overflow:'hidden'}}>
      {routingTableStore.tags.map((t,i)=>(
        <View key={t.label} style={{flexDirection:'row',alignItems:'center',padding:16,borderTopWidth:i?0.5:0,borderTopColor:'#e5e5ea'}}>
          <View style={{flex:1}}>
            <Text style={{fontSize:16,fontWeight:'600'}}>{t.label}</Text>
            <Text style={{color:'#6f6a7a',fontSize:13}}>{t.modelName}</Text>
            <Text style={{color:'#6f6a7a',fontSize:13}}>{t.description}</Text>
          </View>
          <Switch value={t.enabled} onValueChange={()=>routingTableStore.toggle(t.label)} />
        </View>))}
    </View>
    <Pressable onPress={()=>routingTableStore.reset()} style={{marginTop:16,backgroundColor:'#111',borderRadius:999,padding:14,alignItems:'center'}}>
      <Text style={{color:'#fff',fontWeight:'600'}}>Reset to expert set</Text>
    </Pressable>
  </ScrollView>
));
export default RoutingTableScreen;
