import { ThemedText } from '@/components/themed-text';
import usePushNotificactions from '@/hooks/usePushNotificactions';
import { FlatList, View } from 'react-native';

const PushApp = () => {
    const {expoPushToken, notifications} = usePushNotificactions();
  return (
    <View style={{ marginHorizontal: 10, marginTop: 5 }}>
      {/* <ThemedText>Token: {expoPushToken}</ThemedText> */}

      <ThemedText
        style={{
          marginTop: 10,
          fontWeight: "bold",
          fontSize: 25,
        }}
      >
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.request.identifier}
          renderItem={({ item }) => (
            <View>
              <ThemedText style={{ fontWeight: "bold" }}>
                {item.request.content.title}
              </ThemedText>
              <ThemedText>{item.request.content.body}</ThemedText>
              <ThemedText>
                {JSON.stringify(item.request.content.data, null, 2)}
              </ThemedText>
            </View>
          )}
          ItemSeparatorComponent={() => (
            <View 
                style={{ height:1, backgroundColor: 'grey', opacity: 0.3 }}
            />
          )}
        />
      </ThemedText>
    </View>
  );
}

export default PushApp