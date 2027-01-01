import React from 'react';
import {Animated, Pressable, View} from 'react-native';
import {observer} from 'mobx-react';
import {Text} from 'react-native-paper';
import {styles} from './styles';
import {Menu} from '../Menu';
import {modelStore} from '../../store';
import {cleanModelName} from '../../utils/modelDisplayName';
import {ModelIcon} from '../ModelIcon/ModelIcon';

// Pocket-MoE 0.8.4: clean name only (no duplicate params), official-ish family icon.
export const ChatHeaderTitle: React.FC = observer(() => {
  const [visible, setVisible] = React.useState(false);
  const scale = React.useRef(new Animated.Value(1)).current;
  const chev = React.useRef(new Animated.Value(0)).current;
  const spring = (v: Animated.Value, to: number) =>
    Animated.spring(v, {toValue: to, useNativeDriver: true, damping: 14, stiffness: 220}).start();
  React.useEffect(() => spring(chev, visible ? 1 : 0), [visible]); // eslint-disable-line
  const active = modelStore.activeModel;
  const name = cleanModelName(active?.name);
  const models = modelStore.availableModels ?? [];
  return (
    <View style={styles.container}>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        anchorPosition="bottom"
        anchor={
          <Animated.View style={{transform: [{scale}]}}>
            <Pressable
              testID="model-selector"
              accessibilityRole="button"
              onPressIn={() => spring(scale, 0.96)}
              onPressOut={() => spring(scale, 1)}
              onPress={() => setVisible(true)}
              style={styles.glassPill}>
              <ModelIcon name={active?.name} size={30} />
              <Text numberOfLines={1} style={styles.title}>{name}</Text>
              <Animated.Text
                style={[styles.chevron, {transform: [{rotate: chev.interpolate({inputRange: [0, 1], outputRange: ['0deg', '90deg']})}]}]}>
                ›
              </Animated.Text>
            </Pressable>
          </Animated.View>
        }>
        {models.length === 0 ? (
          <Menu.Item label="No models yet" disabled onPress={() => {}} />
        ) : (
          models.map(model => (
            <Menu.Item
              key={model.id}
              label={cleanModelName(model?.name)}
              selectable
              selected={model.id === modelStore.activeModelId}
              onPress={() => { modelStore.selectModel(model); setVisible(false); }}
            />
          ))
        )}
      </Menu>
    </View>
  );
});
