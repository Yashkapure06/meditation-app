import { View, Text, TouchableOpacity, Image } from "react-native";

import styles from "./popularjobcard.style";
import { checkImageURL } from "../../../../utils";

const PopularJobCard = ({ item, selectedMeditation, handleCardPress }) => {
  return (
    <TouchableOpacity
      style={styles.container(selectedMeditation, item)}
      onPress={() => handleCardPress(item)}
    >
      <TouchableOpacity style={styles.logoContainer(selectedMeditation, item)}>
        <Image
          source={{
            uri: item?.image,
          }}
          resizeMode="cover"
          style={styles.logoImage}
        />
      </TouchableOpacity>
      <View style={styles.tabsContainer}>
        <Text style={styles.companyName} numberOfLines={1}>
          {item.target}
        </Text>
      </View>

      <View style={styles.infoContainer}>
        <Text
          style={styles.jobName(selectedMeditation, item)}
          numberOfLines={1}
        >
          {item.title}
        </Text>
        <View style={styles.infoWrapper}>
          <Text style={styles.publisher(selectedMeditation, item)}>
            {item?.description}
          </Text>
        </View>
      </View>
      <Text style={styles.location}> {item.duration}</Text>
    </TouchableOpacity>
  );
};

export default PopularJobCard;
