import React from 'react';
import {Animated, Pressable, View} from 'react-native';
import {observer} from 'mobx-react';
import {Text} from 'react-native-paper';
import {styles} from './styles';
import {Menu} from '../Menu';
import {modelStore} from '../../store';
import {formatNumber} from '../../utils';
import {cleanModelName, modelFamilyIcon} from '../../utils/modelDisplayName';

// Pocket-MoE 0.8.1: Liquid Glass model selector, family icon, clean names
// (quant variants hidden), spring press + chevron.
export const ChatHeaderTitle: React.FC = observer(() => {
  const [visible, setVisible] = React.useState(false);
  const scale = React.useRef(new Animated.Value(1)).current;
  const chev = React.useRef(new Animated.Value(0)).current;
  const spring = (v: Animated.Value, to: number) =>
    Animated.spring(v, {toValue: to, useNativeDriver: true, damping: 14, stiffness: 220}).start();
  React.useEffect(() => spring(chev, visible ? 1 : 0), [visible]); // eslint-disable-line
  const active = modelStore.activeModel;
  const name = cleanModelName(active?.name);
  const icon = modelFamilyIcon(active?.name);
  const models = modelStore.availableModels;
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
              <View style={[styles.avatar, {backgroundColor: icon.bg}]}>
                <Text style={[styles.avatarGlyph, {color: icon.fg}]}>{icon.glyph}</Text>
              </View>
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
              label={`${modelFamilyIcon(model.name).glyph}  ${cleanModelName(model.name)}${model.params > 0 ? `  ${formatNumber(model.params, 2, true, false)}` : ''}`}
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
