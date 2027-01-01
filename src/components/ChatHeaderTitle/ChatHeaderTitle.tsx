import React from 'react';
import {Pressable, View} from 'react-native';
import {observer} from 'mobx-react';
import {Text} from 'react-native-paper';
import {styles} from './styles';
import {Menu} from '../Menu';
import {modelStore} from '../../store';
import {formatNumber} from '../../utils';

// Pocket-MoE: centered interactive model selector "Model params >".
// Reuses existing modelStore.selectModel (same path as HeaderRight menu).
export const ChatHeaderTitle: React.FC = observer(() => {
  const [visible, setVisible] = React.useState(false);
  const active = modelStore.activeModel;
  const name = active?.name || 'Pocket-MoE Router';
  const params =
    active && active.params > 0
      ? ` ${formatNumber(active.params, 2, true, false)}`
      : '';
  const models = modelStore.availableModels;
  return (
    <View style={styles.container}>
      <Menu
        visible={visible}
        onDismiss={() => setVisible(false)}
        anchorPosition="bottom"
        anchor={
          <Pressable
            testID="model-selector"
            accessibilityRole="button"
            onPress={() => setVisible(true)}
            style={styles.pressable}>
            <Text numberOfLines={1} style={styles.title}>
              {name}
              <Text style={styles.params}>{params}</Text>
              <Text style={styles.chevron}> ›</Text>
            </Text>
          </Pressable>
        }>
        {models.length === 0 ? (
          <Menu.Item label="No models yet" disabled onPress={() => {}} />
        ) : (
          models.map(model => (
            <Menu.Item
              key={model.id}
              label={
                model.params > 0
                  ? `${model.name}  ${formatNumber(model.params, 2, true, false)}`
                  : model.name
              }
              selectable
              selected={model.id === modelStore.activeModelId}
              onPress={() => {
                modelStore.selectModel(model);
                setVisible(false);
              }}
            />
          ))
        )}
      </Menu>
    </View>
  );
});
