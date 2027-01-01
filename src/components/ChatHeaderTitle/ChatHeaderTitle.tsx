import React from 'react';
import {View} from 'react-native';
import {observer} from 'mobx-react';
import {Text} from 'react-native-paper';
import {styles} from './styles';
import {modelStore} from '../../store';
// Pocket-MoE: centered plain-text model selector (spec). Tap handling /
// dropdown is phase 2; name falls back to Router label.
export const ChatHeaderTitle: React.FC = observer(() => {
  const name = modelStore.activeModel?.name || 'Pocket-MoE Router';
  return (
    <View style={styles.container}>
      <Text numberOfLines={1} style={styles.title}>{name} <Text style={styles.chevron}>›</Text></Text>
    </View>
  );
});
